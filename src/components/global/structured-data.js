import React from "react";
import Head from "next/head";

// "<" is escaped so that CMS text such as "</script>" cannot close the tag.
const toJsonLd = (item) => JSON.stringify(item).replace(/</g, "\\u003c");

/** Renders one or more Schema.org JSON-LD blocks inside Next Head. */
export default function StructuredData({ id = "json-ld", data }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (items.length === 0) return null;

  return (
    <Head>
      {items.map((item, idx) => (
        <script
          key={`${id}-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(item) }}
        />
      ))}
    </Head>
  );
}
