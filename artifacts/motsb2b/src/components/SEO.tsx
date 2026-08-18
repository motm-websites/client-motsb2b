import { Helmet } from "react-helmet-async";
import { SITE_URL, SITE_NAME } from "@/config/site";

const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.png`;

/** Organization + LocalBusiness JSON-LD — included on every page via the Layout. */
export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "MOTSB2B",
      alternateName: "MOTS B2B",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/og-image.png`,
      },
      description:
        "B2B growth and sales-execution consultancy for Indian engineering, manufacturing, and industrial businesses.",
      parentOrganization: {
        "@type": "Organization",
        name: "MOTM Technologies",
        url: "https://motm.tech",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road",
        addressLocality: "Wagholi",
        addressRegion: "Pune",
        postalCode: "412207",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: [
        "B2B Lead Generation",
        "B2B Sales Strategy",
        "Pipeline Development",
        "Industrial Sales",
        "Go-to-Market Execution",
        "ICP Targeting",
        "Channel Partner Development",
      ],
      sameAs: [
        "https://in.linkedin.com/company/mot-marketings",
        "https://www.facebook.com/motmtechnologies?mibextid=ZbWKwL",
        "https://www.instagram.com/we_are_motm?igsh=MXR1ZTl4eXptbmN5aQ==&igsi=MXR1ZTl4eXptbmN5aQ==",
        "https://motm.tech",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "MOTSB2B",
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road",
        addressLocality: "Wagholi",
        addressRegion: "Pune",
        postalCode: "412207",
        addressCountry: "IN",
      },
    },
  ],
};

export interface SEOProps {
  /** Page-specific title — will be suffixed with " | MOTSB2B" */
  title: string;
  description: string;
  /** Path only, e.g. "/" or "/services" */
  canonical?: string;
  ogImage?: string;
  type?: "website" | "article";
  article?: {
    publishedTime?: string;
    author?: string;
  };
  /** Extra JSON-LD schema objects to inject alongside the base org schema */
  jsonLd?: object | object[];
  /** Set to true on the home page to suppress the " | MOTSB2B" suffix */
  fullTitle?: boolean;
}

export function SEO({
  title,
  description,
  canonical,
  ogImage,
  type = "website",
  article,
  jsonLd,
  fullTitle = false,
}: SEOProps) {
  const pageTitle = fullTitle ? title : `${title} | ${SITE_NAME}`;
  const canonicalHref = canonical ? `${SITE_URL}${canonical}` : undefined;
  const ogImageHref = ogImage ?? DEFAULT_OG_IMAGE;

  // Combine all JSON-LD into a single @graph for clean output
  const extraSchemas = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];
  const fullGraph = {
    "@context": "https://schema.org",
    "@graph": [...ORG_JSONLD["@graph"], ...extraSchemas],
  };

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {canonicalHref && <link rel="canonical" href={canonicalHref} />}

      {/* OpenGraph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImageHref} />
      {canonicalHref && <meta property="og:url" content={canonicalHref} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageHref} />

      {/* Article-specific */}
      {article?.publishedTime && (
        <meta property="article:published_time" content={article.publishedTime} />
      )}
      {article?.author && (
        <meta property="article:author" content={article.author} />
      )}

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(fullGraph)}</script>
    </Helmet>
  );
}
