import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Central SEO configuration for Bhushan Dental Clinic.
 * Every page reads its title / description / canonical / structured data from here,
 * so the pre-renderer (scripts/prerender.mjs) writes exactly the same tags the
 * browser sets at runtime.
 */

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) ??
  "https://bhushan-dental-clinic.vercel.app"
).replace(/\/$/, "");

export const SITE = {
  name: "Bhushan Dental Clinic",
  doctor: "Dr. Aditya Bhushan",
  url: SITE_URL,
  phone: "+91 98926 16242",
  phoneE164: "+919892616242",
  whatsapp: "https://wa.me/919892616242",
  email: "adityabhushan0004@gmail.com",
  street: "1st Floor, Sahu Complex, Main Road",
  locality: "Nayagaon",
  region: "Bihar",
  postalCode: "841217",
  country: "IN",
  ogImage: `${SITE_URL}/opengraph.jpg`,
  hours: "Mo-Su 10:00-18:00",
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** extra keywords folded into the visible page copy + meta keywords */
  keywords?: string;
  noindex?: boolean;
  /** schema.org breadcrumb label */
  label: string;
};

export const PAGES: PageMeta[] = [
  {
    path: "/",
    label: "Home",
    title:
      "Bhushan Dental Clinic | Best Dentist in Nayagaon, Bihar | Dr. Aditya Bhushan",
    description:
      "Bhushan Dental Clinic in Nayagaon, Bihar offers painless root canal treatment, dental implants, braces, teeth whitening and kids' dentistry. Open daily 10 AM–6 PM. Call +91 98926 16242 to book.",
    keywords:
      "dentist in Nayagaon Bihar, dental clinic Nayagaon, root canal treatment Bihar, dental implants Nayagaon, teeth whitening Bihar, braces Nayagaon, best dentist Rohtas",
  },
  {
    path: "/about",
    label: "About Us",
    title: "About Dr. Aditya Bhushan | Bhushan Dental Clinic, Nayagaon, Bihar",
    description:
      "Meet Dr. Aditya Bhushan and the team behind Bhushan Dental Clinic in Nayagaon, Bihar — modern sterilisation, digital diagnostics and gentle, family-friendly dental care.",
    keywords:
      "Dr Aditya Bhushan dentist, dental clinic about Nayagaon Bihar, BDS dentist Bihar",
  },
  {
    path: "/treatments",
    label: "Treatments",
    title:
      "Dental Treatments in Nayagaon, Bihar | Root Canal, Implants, Braces & Whitening",
    description:
      "Complete dental treatments at Bhushan Dental Clinic, Nayagaon: root canal treatment, dental implants, braces and aligners, teeth whitening, dentures, extractions and paediatric dentistry.",
    keywords:
      "root canal cost Bihar, dental implant Nayagaon, braces treatment Bihar, teeth whitening Nayagaon, dentures Bihar, tooth extraction",
  },
  {
    path: "/gallery",
    label: "Gallery",
    title: "Clinic Gallery | Bhushan Dental Clinic, Nayagaon, Bihar",
    description:
      "Take a look inside Bhushan Dental Clinic in Nayagaon, Bihar — our treatment rooms, sterilisation setup, equipment and happy patient smiles.",
    keywords: "dental clinic photos Nayagaon, dental clinic gallery Bihar",
  },
  {
    path: "/testimonials",
    label: "Patient Reviews",
    title: "Patient Reviews | Bhushan Dental Clinic, Nayagaon, Bihar",
    description:
      "Read what patients from Nayagaon, Sasaram and across Rohtas say about painless treatment and friendly care at Bhushan Dental Clinic, Bihar.",
    keywords:
      "Bhushan Dental Clinic reviews, best dentist Nayagaon reviews, patient testimonials Bihar",
  },
  {
    path: "/blog",
    label: "Blog",
    title: "Dental Health Blog | Tips from Dr. Aditya Bhushan, Bihar",
    description:
      "Practical oral health advice from Dr. Aditya Bhushan — how to stop tooth pain, brush correctly, care for braces and keep your gums healthy in Bihar's climate.",
    keywords:
      "dental care tips, tooth pain remedies, oral hygiene blog Bihar, dentist advice",
  },
  {
    path: "/contact",
    label: "Contact & Appointment",
    title: "Book a Dental Appointment | Bhushan Dental Clinic, Nayagaon, Bihar",
    description:
      "Book your dental appointment at Bhushan Dental Clinic, 1st Floor, Sahu Complex, Main Road, Nayagaon, Bihar 841217. Call or WhatsApp +91 98926 16242. Open daily 10 AM–6 PM.",
    keywords:
      "book dentist appointment Nayagaon, dental clinic contact Bihar, emergency dentist Nayagaon",
  },
];

export const pageFor = (path: string): PageMeta =>
  PAGES.find((p) => p.path === path) ?? PAGES[0];

const breadcrumb = (page: PageMeta) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    ...(page.path === "/"
      ? []
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: page.label,
            item: `${SITE_URL}${page.path}`,
          },
        ]),
  ],
});

export const DENTIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
  "@id": `${SITE_URL}/#clinic`,
  name: SITE.name,
  alternateName: "Bhushan Dental Clinic Nayagaon",
  description:
    "Bhushan Dental Clinic is a family dental practice in Nayagaon, Bihar led by Dr. Aditya Bhushan, offering root canal treatment, dental implants, braces, teeth whitening and paediatric dentistry.",
  url: `${SITE_URL}/`,
  image: SITE.ogImage,
  logo: `${SITE_URL}/favicon.svg`,
  telephone: SITE.phoneE164,
  email: SITE.email,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
  medicalSpecialty: "Dentistry",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    addressLocality: SITE.locality,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  areaServed: [
    { "@type": "City", name: "Nayagaon" },
    { "@type": "City", name: "Sasaram" },
    { "@type": "AdministrativeArea", name: "Rohtas, Bihar" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  employee: {
    "@type": "Person",
    name: SITE.doctor,
    jobTitle: "Dentist",
    medicalSpecialty: "Dentistry",
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/contact`,
      inLanguage: "en-IN",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "Reservation", name: "Dental appointment" },
  },
  sameAs: [SITE.whatsapp],
};

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Where is Bhushan Dental Clinic located?",
    a: "Bhushan Dental Clinic is at 1st Floor, Sahu Complex, Main Road, Nayagaon, Bihar 841217, easily reachable from Sasaram and the rest of Rohtas district.",
  },
  {
    q: "What are the clinic timings?",
    a: "We are open every day, Monday to Sunday, from 10:00 AM to 6:00 PM. For dental emergencies call +91 98926 16242 and we will fit you in the same day.",
  },
  {
    q: "How much does a root canal cost in Bihar?",
    a: "Root canal treatment at Bhushan Dental Clinic is priced by tooth and case complexity. Call or WhatsApp +91 98926 16242 with your X-ray for an exact, no-obligation quote before treatment starts.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. Paediatric dentistry is one of our core services — gentle check-ups, fluoride application, sealants and habit correction for children of every age.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the appointment form on the Contact page, call +91 98926 16242, or tap the WhatsApp button. We confirm most requests within 1–2 hours during clinic hours.",
  },
  {
    q: "Is root canal treatment painful?",
    a: "Modern root canal treatment is done under local anaesthesia with rotary endodontics, so most patients report little to no discomfort during or after the procedure.",
  },
];

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE.name,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#clinic` },
};

/* ------------------------------------------------------------------ */
/* DOM helpers                                                         */
/* ------------------------------------------------------------------ */

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/** Applies the metadata for the current route. Renders nothing. */
export function Seo() {
  const [location] = useLocation();

  useEffect(() => {
    const page = pageFor(location);
    const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;

    document.title = page.title;
    setMeta("name", "description", page.description);
    if (page.keywords) setMeta("name", "keywords", page.keywords);
    setMeta("name", "robots", page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta("name", "author", SITE.doctor);
    setMeta("name", "geo.region", "IN-BR");
    setMeta("name", "geo.placename", `${SITE.locality}, ${SITE.region}`);

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE.name);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", SITE.ogImage);
    setMeta("property", "og:image:width", "1280");
    setMeta("property", "og:image:height", "720");
    setMeta("property", "og:locale", "en_IN");

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);
    setMeta("name", "twitter:image", SITE.ogImage);

    setLink("canonical", url);

    setJsonLd("ld-clinic", DENTIST_SCHEMA);
    setJsonLd("ld-website", WEBSITE_SCHEMA);
    setJsonLd("ld-breadcrumb", breadcrumb(page));
    if (page.path === "/") setJsonLd("ld-faq", FAQ_SCHEMA);
  }, [location]);

  return null;
}
