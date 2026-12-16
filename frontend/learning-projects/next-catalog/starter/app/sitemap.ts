export default function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  return ['desk','pen'].map(slug => ({url: base + '/products/' + slug}));
}
