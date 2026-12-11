import type { MetadataRoute } from 'next';
import { LEGAL_DOCUMENTS } from '@/lib/legal-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/providers',
    '/suppliers',
    '/categories',
    '/request-quote',
    '/bulk-enquiry',
    '/contact',
    '/legal',
    '/register',
    '/login',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const legalRoutes = LEGAL_DOCUMENTS.map((doc) => ({
    url: `${baseUrl}/legal/${doc.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...legalRoutes];
}
