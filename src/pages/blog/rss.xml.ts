import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { getPosts, postUrl } from '../../lib/blog';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts
    .map((p) => {
      const url = `${site.url}${postUrl(p)}`;
      return `    <item>
      <title>${escape(p.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escape(p.data.description)}</description>
      <pubDate>${p.data.pubDate.toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)} blog</title>
    <link>${site.url}/blog/</link>
    <description>Plain-English GST guides for Indian Shopify sellers.</description>
    <language>en-in</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
