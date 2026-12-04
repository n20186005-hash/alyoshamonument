import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { nearbyAlternates, nearbyCopy } from '@/lib/nearby';
import { nearbyRoutes, routeCopy, routeLeg, routePath } from '@/lib/nearby-routes';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyRoutes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const route = nearbyRoutes.find((item) => item.slug === slug);
  if (!route) notFound();
  return { title: route.title[locale], description: route.intro[locale], alternates: nearbyAlternates(locale, routePath(slug)) };
}

export default async function WalkingRoute({ params }: Props) {
  const { locale, slug } = await params;
  const route = nearbyRoutes.find((item) => item.slug === slug);
  if (!route) notFound();
  setRequestLocale(locale);
  const copy = routeCopy[locale];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-12">
        <a href={`/${locale}/nearby`} className="underline">{nearbyCopy[locale].nearby}</a>
        <h1 className="font-display mb-4 mt-5 text-4xl font-bold">{route.title[locale]}</h1>
        <p className="mb-8 max-w-3xl">{route.intro[locale]}</p>
        <ol className="list-decimal space-y-4 pl-7 marker:font-bold">
          {route.stops.map((place, index) => {
            const next = route.stops[index + 1];
            return (
              <li key={place.slug} className="rounded-xl border p-4" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <h2 className="text-xl font-semibold"><a className="underline" href={`/${locale}/nearby/${place.slug}`}>{place[locale].name}</a></h2>
                <p className="mt-2">{place[locale].intro}</p>
                {next && (
                  <>
                    <p className="mt-3">{route.legs[index][1][locale]}</p>
                    <a className="mt-1 inline-block underline" href={routeLeg(place, next)}>{copy.map}</a>
                  </>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-8"><a className="underline" href="https://www.visitplovdiv.com/en/node/673">{copy.source}</a></p>
      </main>
      <Footer />
    </>
  );
}
