import { useEffect } from 'react';
import { seo } from '../data/business';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Sets page title, description and Open Graph tags.
 * Restaurant structured data is intentionally omitted until verified business details exist.
 */
export function useDocumentMeta() {
  useEffect(() => {
    document.title = seo.title;
    document.documentElement.lang = 'en';
    setMeta('name', 'description', seo.description);
    setMeta('name', 'theme-color', '#102A43');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:site_name', 'TOCHI EXCLUSIVE');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
  }, []);
}