/**
 * Pre-renders every route of the site into a real HTML file.
 *
 * A client-rendered SPA gives Google an almost empty document. This script boots
 * the built site in headless Chrome, lets React paint each route, then saves the
 * finished DOM as `<route>/index.html`. Vercel's `cleanUrls` then serves those
 * files at /about, /treatments, ... while the SPA still hydrates on top.
 *
 * Usage (after `pnpm build`):
 *   node scripts/prerender.mjs
 */

import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "..", "dist", "public");
const PORT = 4321;

const ROUTES = [
  "/",
  "/about",
  "/treatments",
  "/gallery",
  "/testimonials",
  "/blog",
  "/contact",
];

const CHROME =
  process.env.CHROME_PATH ||
  ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find(
    (p) => existsSync(p),
  );

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
};

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
      let file = path.join(DIST, urlPath);
      if (urlPath.endsWith("/")) file = path.join(file, "index.html");
      if (!existsSync(file) || !path.extname(file)) {
        const withHtml = `${file}.html`;
        if (existsSync(withHtml)) file = withHtml;
        else file = path.join(DIST, "index.html");
      }
      const body = await readFile(file);
      res.writeHead(200, {
        "Content-Type": MIME[path.extname(file)] || "application/octet-stream",
      });
      res.end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)));
}

/** Remove runtime-only chrome so the static HTML is clean and stable. */
function cleanHtml(html) {
  return (
    html
      // landing overlay must never be baked into the static document
      .replace(/<div[^>]*role="dialog"[^>]*aria-label="Welcome to Bhushan Dental Clinic"[\s\S]*?<\/div><\/div>/g, "")
      // vite dev / hmr leftovers
      .replace(/<script[^>]*@vite\/client[^>]*><\/script>/g, "")
  );
}

const server = await startServer();
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  // pretend the intro screen was already dismissed, and kill animations
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("bdc-landing-seen-v1", "1");
    } catch {}
  });

  for (const route of ROUTES) {
    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });

    // trigger every whileInView animation by walking down the page
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += window.innerHeight * 0.8;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 120);
          else {
            window.scrollTo(0, 0);
            setTimeout(resolve, 400);
          }
        };
        step();
      });
    });

    await new Promise((r) => setTimeout(r, 900));

    // freeze framer-motion inline styles at their final, visible values
    await page.evaluate(() => {
      document
        .querySelectorAll("[style*='opacity']")
        .forEach((el) => {
          if (el.style.opacity === "0") el.style.opacity = "1";
          if (el.style.transform && el.style.transform.includes("translate"))
            el.style.transform = "none";
        });
    });

    const html = cleanHtml(await page.content());
    const outDir = route === "/" ? DIST : path.join(DIST, route);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), html, "utf8");
    console.log(`prerendered ${route} -> ${path.relative(DIST, outDir)}/index.html (${(html.length / 1024).toFixed(0)} kB)`);
  }

  // a real 404 page instead of silently serving the home page
  await page.goto(`http://localhost:${PORT}/this-page-does-not-exist`, {
    waitUntil: "networkidle0",
    timeout: 60000,
  });
  await writeFile(
    path.join(DIST, "404.html"),
    cleanHtml(await page.content()),
    "utf8",
  );
  console.log("prerendered 404.html");
} finally {
  await browser.close();
  server.close();
}
