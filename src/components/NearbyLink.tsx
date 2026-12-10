import { nearbyCopy, places } from '@/lib/nearby';
import type { Locale } from '@/i18n/routing';

const featuredSlugs = ['roman-stadium', 'bishops-basilica', 'ethnographic-museum', 'klianti-house', 'small-basilica', 'tsar-simeon-garden', 'youth-hill'];
const featuredPlaces = featuredSlugs.flatMap((slug) => places.filter((place) => place.slug === slug));

export default function NearbyLink({ locale, featured = false }: { locale: Locale; featured?: boolean }) {
  const copy = nearbyCopy[locale];
  const link = (
    <a className="font-semibold underline underline-offset-4" style={{ color: 'var(--accent)' }} href={`/${locale}/nearby`}>
      {copy.nearby} →
    </a>
  );

  if (!featured) return <div className="mx-auto max-w-5xl px-4 py-6 text-center">{link}</div>;

  return (
    <section className="section-padding" aria-labelledby="nearby-title" style={{ background: 'var(--bg-secondary)' }}>
      <div className="mx-auto max-w-5xl">
        <h2 id="nearby-title" className="font-display mb-3 text-3xl font-semibold">{copy.nearby}</h2>
        <p className="mb-5">{copy.intro}</p>
        <ul className="mb-5 grid gap-3 sm:grid-cols-3">
          {featuredPlaces.map((place) => (
            <li key={place.slug}>
              <a className="block h-full rounded-xl border p-4 font-medium underline underline-offset-4"
                style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                href={`/${locale}/nearby/${place.slug}`}>
                {place[locale].name}
              </a>
            </li>
          ))}
        </ul>
        {link}
      </div>
    </section>
  );
}
