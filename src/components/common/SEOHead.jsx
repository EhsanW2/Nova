import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

export function SEOHead({ title, description, canonicalPath = '', structuredData = null }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.brand.name}`
      : `${siteConfig.brand.name} | فروشگاه آنلاین لوازم آرایشی، مراقبت پوست و زیبایی`;
    document.title = fullTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description || siteConfig.brand.description);

    if (canonicalPath) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${siteConfig.brand.domain}${canonicalPath}`);
    }

    let scriptEl = document.getElementById('nova-jsonld');
    if (structuredData) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'nova-jsonld';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(structuredData);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, canonicalPath, structuredData]);

  return null;
}
