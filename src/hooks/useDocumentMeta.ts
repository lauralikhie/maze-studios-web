import { useEffect } from 'react';
import { siteConfig } from '@/config/siteConfig';

interface DocumentMetaOptions {
  title: string;
  description: string;
  path?: string;
}

export function useDocumentMeta({ title, description, path = '/' }: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    const baseUrl =
      (import.meta.env.VITE_SITE_URL?.trim() || siteConfig.seo.siteUrl).replace(
        /\/$/,
        ''
      );
    const canonicalHref = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  }, [title, description, path]);
}
