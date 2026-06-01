import { Helmet } from "react-helmet";

export default function SeoHelmet({ title, description, keywords, url }) {
  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {url && <link rel="canonical" href={url} />}
    </Helmet>
  );
}
