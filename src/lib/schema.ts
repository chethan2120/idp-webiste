import { ADDRESS, EMAIL, PARENT_NAME, PARENT_URL, PHONE, SITE_NAME, SITE_URL, SOCIALS } from "@/config/site";
import { ALL_PACKS, BUNDLES } from "@/config/packages";

// JSON-LD built only from facts in docs/ (no ratings, no invented data).
export const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: EMAIL,
      telephone: PHONE,
      parentOrganization: { "@type": "Organization", name: PARENT_NAME, url: PARENT_URL },
      ...(SOCIALS.length ? { sameAs: SOCIALS.map((s) => s.href) } : {}),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#dubai`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      telephone: PHONE,
      email: EMAIL,
      priceRange: "AED 950 – AED 9,990",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${ADDRESS.line1}, ${ADDRESS.area}`,
        postOfficeBoxNumber: ADDRESS.poBox.replace("P.O. Box ", ""),
        addressLocality: ADDRESS.city,
        addressCountry: ADDRESS.countryCode,
      },
      areaServed: ["AE", "SA", "OM", "QA", "BH", "KW"],
      parentOrganization: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en",
    },
  ],
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...ALL_PACKS.map((p) => ({
      "@type": "Service",
      name: p.name,
      description: p.summary,
      provider: { "@id": `${SITE_URL}/#org` },
      areaServed: "AE",
      offers: { "@type": "Offer", price: p.price, priceCurrency: "AED", url: `${SITE_URL}/#pricing` },
    })),
    ...BUNDLES.map((b) => ({
      "@type": "Service",
      name: b.name,
      provider: { "@id": `${SITE_URL}/#org` },
      offers: { "@type": "Offer", price: b.price, priceCurrency: "AED", url: `${SITE_URL}/#pricing` },
    })),
  ],
};

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});

export const breadcrumbSchema = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});
