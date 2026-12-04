import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['zh', 'en', 'bg'],
  defaultLocale: 'bg',
  localePrefix: {
    mode: 'always',
  },
  pathnames: {
    '/': '/',
    '/nearby': '/nearby',
    '/nearby/routes/[slug]': '/nearby/routes/[slug]',
    '/nearby/[slug]': '/nearby/[slug]',
    '/bunardzhika-hill': '/bunardzhika-hill',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
