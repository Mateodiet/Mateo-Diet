import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export function SEO({ title, description, canonical }: SEOProps) {
  const baseTitle = "Mateo DIET - Expert en Ingénierie Logicielle";
  const fullTitle = title ? `${title} | ${baseTitle}` : baseTitle;
  const defaultDescription = "Portfolio de Mateo DIET, développeur fullstack chez TENEXA. Découvrez mes compétences en JavaScript, React, Node.js et mes réalisations.";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      {canonical && <link rel="canonical" href={canonical} />}
    </Helmet>
  );
}
