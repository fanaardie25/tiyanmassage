import type { APIRoute } from 'astro';
import { site } from '../data/massageData';

export const GET: APIRoute = ({ site: astroSite }) => {
	const origin = astroSite?.origin ?? site.url;
	const lastmod = new Date().toISOString().split('T')[0];
	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		'\t<url>',
		`\t\t<loc>${origin}/</loc>`,
		`\t\t<lastmod>${lastmod}</lastmod>`,
		'\t\t<changefreq>weekly</changefreq>',
		'\t\t<priority>1.0</priority>',
		'\t</url>',
		'</urlset>',
		'',
	].join('\n');

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
