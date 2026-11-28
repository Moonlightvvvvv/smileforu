import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CRIMSON = "hsl(356 68% 47%)";
const CRIMSON_DARK = "hsl(356 68% 33%)";
const STORAGE_KEY = "bdc-landing-seen-v1";

/**
 * Full-screen landing / intro screen.
 *
 * Shows once per browser session on the very first paint of the site:
 * brand mark, clinic name, tagline and a single "Enter Clinic" action.
 * It is mounted only after hydration, so the pre-rendered HTML that search
 * engines receive never contains the overlay - content stays fully indexable.
 */
export function LandingScreen() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (reduceMotion || seen) return;

    setVisible(true);
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => dismiss(), 2600);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  function dismiss() {
    setVisible(false);
    document.body.style.overflow = "";
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode - fine, it just shows again next visit */
    }
  }

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="landing"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-center"
          style={{ background: "hsl(0 0% 100%)" }}
          role="dialog"
          aria-label="Welcome to Bhushan Dental Clinic"
        >
          {/* soft crimson aura */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 45% at 50% 32%, hsl(356 68% 47% / 0.10), transparent 70%), radial-gradient(50% 40% at 50% 100%, hsl(356 68% 47% / 0.06), transparent 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-4 rounded-[2rem] border md:inset-8"
            style={{ borderColor: "hsl(356 68% 47% / 0.12)" }}
          />

          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-7 flex h-20 w-20 items-center justify-center rounded-full"
            style={{
              background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})`,
              boxShadow: `0 18px 40px ${CRIMSON}44`,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-10 w-10"
              fill="none"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5.5c-1.6-1.7-3.4-2.3-5-1.6C5.2 4.6 4.5 6.7 4.9 9c.3 1.7.8 3 1.2 4.8.3 1.3.4 2.7.8 3.9.3.9.8 1.5 1.4 1.5.8 0 1-.9 1.3-2.3.3-1.4.6-2.6 1.4-2.6s1.1 1.2 1.4 2.6c.3 1.4.5 2.3 1.3 2.3.6 0 1.1-.6 1.4-1.5.4-1.2.5-2.6.8-3.9.4-1.8.9-3.1 1.2-4.8.4-2.3-.3-4.4-2.1-5.1-1.6-.7-3.4-.1-5 1.6Z" />
            </svg>
            <motion.span
              className="absolute inset-0 rounded-full border"
              style={{ borderColor: CRIMSON }}
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.45, opacity: 0 }}
              transition={{ duration: 1.6, repeat: 1, ease: "easeOut" }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em]"
            style={{ color: CRIMSON }}
          >
            Nayagaon · Bihar
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="font-serif text-4xl font-bold leading-tight text-foreground md:text-6xl"
          >
            Bhushan Dental Clinic
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-4 max-w-md text-base text-muted-foreground md:text-lg"
          >
            Painless dentistry, modern equipment and a smile you will love.
            <span className="mt-1 block text-sm">
              Led by Dr. Aditya Bhushan · Open daily 10 AM – 6 PM
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-9 w-full max-w-xs"
          >
            <div
              className="mx-auto h-[2px] w-full overflow-hidden rounded-full"
              style={{ background: "hsl(356 68% 47% / 0.12)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: CRIMSON }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="mt-6 rounded-full px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})`,
                boxShadow: `0 12px 28px ${CRIMSON}33`,
              }}
            >
              Enter Clinic
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
