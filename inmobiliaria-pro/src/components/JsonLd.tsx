export function JsonLd({ data }: { data: any }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function generateRealEstateSchema(property: any) {
  return {
    "@context": "https://schema.org/",
    "@type": "RealEstateListing",
    "name": property.title,
    "description": property.description,
    "url": `https://tudominio.com/propiedades/${property.id}`,
    "image": property.images?.[0]?.url,
    "offers": {
      "@type": "Offer",
      "price": property.price,
      "priceCurrency": "USD"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": property.address
    }
  };
}
