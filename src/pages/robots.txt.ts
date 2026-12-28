import type { APIRoute } from 'astro';
import { site } from '../data/massageData';

export const GET: APIRoute = ({ site: astroSite }) => {
	const origin = astroSite?.origin ?? site.url;
	const body = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`;
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
