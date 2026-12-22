import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PromoStrip from "@/components/PromoStrip";
import Guarantee from "@/components/Guarantee";
import Results from "@/components/Results";
import Pricing from "@/components/Pricing";
import NewProcedures from "@/components/NewProcedures";
import Masters from "@/components/Masters";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { STUDIOS } from "@/lib/studios";
import { PHONE_TEL } from "@/lib/contacts";

// ── JSON-LD structured data ──────────────────────────────────────────────────
//
// Студии берутся из lib/studios.ts. Цены продублированы из
// components/Pricing.tsx: при изменении цены обнови и здесь.
// FAQ-разметку добавляет components/FAQ.tsx.

const SITE_URL = "https://laserstella.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "STELLA — лазерная эпиляция",
  // alternateName нужен, чтобы явно размежеваться в поиске с другим
  // брендом "Stella" (кондитерский Instagram-аккаунт с тем же именем)
  alternateName: [
    "STELLA лазерная эпиляция",
    "Стелла эпиляция Душанбе",
    "Стелла эпиляция Худжанд",
  ],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  sameAs: ["https://www.instagram.com/stella_tajikistan"],
};

// Каждая студия — отдельная валидная сущность HealthAndBeautyBusiness
// с полем address (а не несуществующим "location" со списком адресов).
const studioSchemas = STUDIOS.map((studio) => ({
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#${studio.id}`,
  name: "STELLA — лазерная эпиляция",
  image: `${SITE_URL}${studio.photo ?? "/icon.png"}`,
  url: `${SITE_URL}/studii/${studio.slug}`,
  telephone: PHONE_TEL,
  priceRange: "от 75 сомони",
  description: studio.metaDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: studio.address,
    addressLocality: studio.city,
    addressCountry: "TJ",
  },
  areaServed: studio.city,
  parentOrganization: {
    "@type": "Organization",
    name: "STELLA — лазерная эпиляция",
  },
}));

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Лазерная эпиляция",
  provider: {
    "@type": "Organization",
    name: "STELLA — лазерная эпиляция",
  },
  areaServed: ["Душанбе", "Худжанд"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Зоны лазерной эпиляции",
    itemListElement: [
      { "@type": "Offer", name: "Бикини", price: "160", priceCurrency: "TJS" },
      { "@type": "Offer", name: "Подмышки", price: "150", priceCurrency: "TJS" },
      { "@type": "Offer", name: "Ноги полностью", price: "250", priceCurrency: "TJS" },
      { "@type": "Offer", name: "Лицо", price: "75", priceCurrency: "TJS" },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "STELLA",
  url: SITE_URL,
  publisher: {
    "@type": "Organization",
    name: "STELLA",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.png`,
    },
    sameAs: ["https://www.instagram.com/stella_tajikistan"],
  },
};

const allSchemas = [
  organizationSchema,
  ...studioSchemas,
  serviceSchema,
  websiteSchema,
];

// ────────────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {allSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main>
        <Header />
        <Hero />
        <PromoStrip />
        <Guarantee />
        <Results />
        <Pricing />
        <NewProcedures />
        <Masters />
        <Reviews />
        <FAQ />
        <BookingForm />
        <Footer />
      </main>
    </>
  );
}
