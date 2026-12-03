import { brand, company, contact, profile, site } from "@/data/portfolio";
import { isFilled } from "@/lib/content";

/**
 * Schema.org JSON-LD. Only verified (non-placeholder) fields are included;
 * the Person entity is emitted once a real name is supplied.
 */
export function StructuredData() {
  const abs = (path: string) => new URL(path, site.url).toString();

  const organization = {
    "@type": "Organization",
    "@id": `${company.url}#organization`,
    name: company.name,
    url: company.url,
    logo: abs(brand.badge.src),
    description: company.overview,
    foundingDate: "2016",
    ...(isFilled(contact.email) ? { email: contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "159C, Kamarajar Salai",
      addressLocality: "Madurai",
      postalCode: "625009",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: ["Tamil Nadu", "Puducherry"],
    sameAs: [contact.instagram, contact.facebook].filter(isFilled),
  };

  const portraitIsReal = !profile.portrait.src.includes("placeholder");

  const person = isFilled(profile.name)
    ? {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: profile.name,
        honorificPrefix: "Mr.",
        jobTitle: profile.designation,
        url: site.url,
        worksFor: { "@id": `${company.url}#organization` },
        knowsAbout: profile.expertise,
        address: { "@type": "PostalAddress", addressLocality: "Madurai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        ...(portraitIsReal ? { image: abs(profile.portrait.src) } : {}),
        ...(isFilled(contact.linkedin) ? { sameAs: [contact.linkedin] } : {}),
      }
    : null;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.title,
        inLanguage: "en-IN",
      },
      ...(person ? [person] : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
