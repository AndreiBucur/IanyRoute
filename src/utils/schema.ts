import { business } from "../config/business";

export const businessSchema = {
  "@type": "AutoRepair",
  "@id": `${business.url}/#business`,
  name: business.name,
  url: business.url,
  telephone: business.telephone,
  areaServed: { "@type": "City", name: business.city },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.latitude,
    longitude: business.longitude,
  },
  hasMap: business.mapsUrl,
  openingHoursSpecification: business.openingHours.map((hours) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
    opens: hours.opens,
    closes: hours.closes,
  })),
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    businessSchema,
    {
      "@type": "WebSite",
      "@id": `${business.url}/#website`,
      url: business.url,
      name: business.name,
      inLanguage: business.language,
      publisher: { "@id": `${business.url}/#business` },
    },
  ],
};

export const serviceSchema = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    businessSchema,
    {
      "@type": "Service",
      "@id": `${business.url}${path}#service`,
      name,
      description,
      areaServed: { "@type": "City", name: business.city },
      provider: { "@id": `${business.url}/#business` },
      url: `${business.url}${path}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Acasă", item: `${business.url}/` },
        { "@type": "ListItem", position: 2, name: "Servicii", item: `${business.url}/#servicii` },
        { "@type": "ListItem", position: 3, name, item: `${business.url}${path}` },
      ],
    },
  ],
});
