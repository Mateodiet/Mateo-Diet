import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  type?: "website" | "article";
}

export function SEO({ title, description, canonical, keywords, type = "website" }: SEOProps) {
  const baseTitle = "Mateo DIET - Expert en Ingénierie Logicielle";
  const fullTitle = title ? `${title} | ${baseTitle}` : baseTitle;
  const defaultDescription = "Portfolio de Mateo DIET, développeur fullstack chez TENEXA. Découvrez mes compétences en JavaScript, React, Node.js et mes réalisations dans la cellule innovation Tenex-Lab.";
  const defaultKeywords = "Mateo DIET, développeur fullstack, expert ingénierie logicielle, React, JavaScript, Node.js, TENEXA, portfolio";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:locale" content="fr_FR" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      {canonical && <link rel="canonical" href={canonical} />}
    </Helmet>
  );
}
