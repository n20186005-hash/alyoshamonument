import { nearbyCopy } from '@/lib/nearby';
import type { Locale } from '@/i18n/routing';

export default function NearbyLink({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 text-center">
      <a className="font-semibold underline underline-offset-4" style={{ color: 'var(--accent)' }} href={`/${locale}/nearby`}>
        {nearbyCopy[locale].nearby} →
      </a>
    </div>
  );
}
