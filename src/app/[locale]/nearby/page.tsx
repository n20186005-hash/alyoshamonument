import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { places, nearbyAlternates, nearbyCopy } from '@/lib/nearby';
import { nearbyRoutes, routeCopy, routePath } from '@/lib/nearby-routes';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const copy = nearbyCopy[locale];
  return {
    title: `${copy.nearby} | ${copy.home}`,
    description: copy.intro,
    alternates: nearbyAlternates(locale, '/nearby'),
    openGraph: { title: copy.nearby, description: copy.intro, url: `/${locale}/nearby` },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-12">
        <a className="underline" href={`/${locale}`}>{copy.home}</a>
        <h1 className="mb-4 mt-5 text-4xl font-bold">{copy.nearby}</h1>
        <p className="mb-8">{copy.intro}</p>
        <section className="mb-8" aria-labelledby="walking-routes">
          <h2 id="walking-routes" className="mb-3 text-2xl font-bold">{routeCopy[locale].routes}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {nearbyRoutes.map((route) => (
              <li key={route.slug} className="rounded-xl border p-4" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <a className="text-lg font-semibold underline" href={`/${locale}${routePath(route.slug)}`}>{route.title[locale]}</a>
                <p className="mt-2">{route.intro[locale]}</p>
              </li>
            ))}
          </ul>
        </section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <li key={place.slug} className="overflow-hidden rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
              <a className="block h-full" href={`/${locale}/nearby/${place.slug}`}>
                <img className="aspect-video w-full object-cover" src={place.image} alt={place[locale].name} loading="lazy" />
                <div className="p-4">
                  <h2 className="mb-2 text-lg font-semibold underline underline-offset-4">{place[locale].name}</h2>
                  <p>{place[locale].intro}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
