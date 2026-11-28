type MetadataProps = { title: string; description: string; path: string; image?: string };

export function Metadata({ title, description, path, image = 'monument' }: MetadataProps) {
  const siteUrl = import.meta.env.VITE_SITE_URL as string | undefined;
  const canonical = siteUrl ? new URL(path, siteUrl).href : undefined;
  const shareImage = siteUrl ? new URL(`/images/void-form/${image}-1800.jpg`, siteUrl).href : undefined;
  return <>
    <title>{`${title} — VOID & FORM`}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={`${title} — VOID & FORM`} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_AU" />
    <meta name="twitter:card" content="summary_large_image" />
    {canonical && <link rel="canonical" href={canonical} />}
    {canonical && <meta property="og:url" content={canonical} />}
    {shareImage && <meta property="og:image" content={shareImage} />}
  </>;
}
