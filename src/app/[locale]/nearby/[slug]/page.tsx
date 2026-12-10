import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { places, nearbyAlternates, nearbyCopy, placeMap, siteUrl, walkingMap } from '@/lib/nearby';
import { nearbyRoutes, routeCopy, routeLeg, routePath } from '@/lib/nearby-routes';
import { visitCopy, visitNotes } from '@/lib/nearby-visit';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  const { name, intro } = place[locale];
  const path = `/nearby/${slug}`;
  return {
    title: `${name} | ${nearbyCopy[locale].nearby}`,
    description: intro,
    alternates: nearbyAlternates(locale, path),
    openGraph: { title: name, description: intro, url: `/${locale}${path}`, images: [{ url: place.image, alt: name }] },
  };
}

export default async function AttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];
  const content = place[locale];
  const labels = visitCopy[locale];
  const guide = visitNotes[slug];
  const note = guide[locale];
  const hours = content.hours || copy.hoursPrompt;
  const fee = content.fee || copy.feePrompt;
  const visitorUrl = place.visitorUrl || place.source;
  const feeUrl = place.feeUrl || place.ticketUrl;
  const streetAddress = /^(ул|бул|пл)\./.test(place.bg.address) ? place.bg.address.split(',')[0] : undefined;
  const maps = placeMap(place.bg.name, streetAddress || place.bg.address);
  const destination = `${place.latitude},${place.longitude}`;
  const directions = walkingMap('Паметник „Альоша“, Пловдив', destination);
  const transit = `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', destination, travelmode: 'transit' })}`;
  const url = `${siteUrl}/${locale}/nearby/${slug}`;
  const nearby = places.filter((entry) => entry.slug !== slug)
    .map((entry) => ({
      entry,
      distance: Math.hypot(entry.latitude - place.latitude, (entry.longitude - place.longitude) * 0.74),
    }))
    .sort((first, second) => first.distance - second.distance)
    .slice(0, 3)
    .map(({ entry }) => entry);
  const themed = nearbyRoutes.find((route) => route.stops.some((stop) => stop.slug === slug));
  const themedIndex = themed?.stops.findIndex((stop) => stop.slug === slug) ?? -1;
  const routeNext = themed?.stops[themedIndex + 1];
  const nextStop = routeNext || nearby[0];
  const nextDirections = walkingMap(destination, `${nextStop.latitude},${nextStop.longitude}`);
  const info = [
    [copy.address, content.address],
    [labels.kind, labels.types[guide.terrain]],
    [copy.operator, content.operator],
    [copy.hours, hours],
    [copy.admission, fee],
    [copy.reviews, place.votes > 0 ? `${place.rating.toLocaleString(locale)} / 5 · ${place.votes.toLocaleString(locale)} ${copy.votes} · ${place.ratingPlatform || copy.source}` : ''],
  ].filter(([, value]) => value);
  const ratingDate = place.ratingDate
    ? new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(place.ratingDate))
    : copy.ratingDate;
  const ratingSource = place.ratingPlatform
    ? <a className="underline" href={place.ratingUrl}>{place.ratingPlatform}</a>
    : copy.source;
  const answers = [content.access, hours, fee, content.tip, copy.ratingPrompt];
  const schema = {
    '@context': 'https://schema.org', '@type': 'TouristAttraction', name: content.name,
    description: content.intro, url, image: place.image, hasMap: maps,
    geo: { '@type': 'GeoCoordinates', latitude: place.latitude, longitude: place.longitude },
    address: { '@type': 'PostalAddress', addressLocality: 'Plovdiv', addressCountry: 'BG', streetAddress: content.address },
  };
  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="relative isolate flex min-h-[55vh] items-end overflow-hidden text-white">
          <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={place.image} alt={content.name} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="mx-auto w-full max-w-5xl px-4 py-10">
            <a className="underline" href={`/${locale}/nearby`}>{copy.nearby} →</a>
            <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">{content.name}</h1>
            {content.tagline && <p className="mt-3 max-w-2xl text-lg">{content.tagline}</p>}
            <p className="my-4 max-w-2xl">{labels.types[guide.terrain]} · {content.address}</p>
            {place.votes > 0 && <p className="mb-3">★ {place.rating.toLocaleString(locale)} / 5 · {place.votes.toLocaleString(locale)} {copy.votes} · {ratingSource} · {ratingDate}</p>}
            {content.hours && <p className="mb-3">{content.hours}</p>}
            <a className="inline-block rounded-md bg-white px-4 py-2 font-semibold text-black" href={maps}>{copy.map}</a>
          </div>
        </section>
        <article className="mx-auto max-w-5xl space-y-9 px-4 py-8">
          <section className="rounded-xl p-5 sm:p-7" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display mb-3 text-2xl font-bold">{copy.about}{locale === 'bg' ? ' · ' : ' '}{content.name}</h2>
            <p><strong>{copy.operator}</strong> · {place.managementUrl ? <a className="underline" href={place.managementUrl}>{content.operator}</a> : content.operator}</p>
            {content.management && <p className="mt-3">{content.management}</p>}
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.explore}</h2>
            <p>{content.intro}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.visit}</h2>
            <p>{content.tip}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.highlights}</h2>
            <p>{note.highlight}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.info}</h2>
            <table className="w-full border-collapse text-left">
              <tbody>
                {info.map(([label, value]) => (
                  <tr key={label} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                    <th scope="row" className="w-1/3 px-3 py-3 align-top font-medium sm:w-1/4">{label}</th>
                    <td className="px-3 py-3">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <div className="grid gap-5 sm:grid-cols-2">
            <section>
              <h2 className="mb-3 text-2xl font-bold">{copy.hours}</h2>
              <p>{hours}</p>
              <a className="mt-2 inline-block underline" href={visitorUrl}>{labels.visitorLink}</a>
            </section>
            <section>
              <h2 className="mb-3 text-2xl font-bold">{copy.admission}</h2>
              <p>{fee}</p>
              {feeUrl && <a className="mt-2 inline-block underline" href={feeUrl}>{labels.ticketDetails}</a>}
              {place.ticketUrl && place.ticketUrl !== feeUrl && <a className="mt-2 block underline" href={place.ticketUrl}>{copy.tickets}</a>}
            </section>
          </div>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.transport}</h2>
            <p>{content.access}</p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              <a className="underline" href={directions}>{copy.fromMonument}</a>
              <a className="underline" href={transit}>{labels.transit}</a>
            </div>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.discover}</h2>
            <p>{content.experience || (content.management && content.history === content.management ? content.observation : content.history)}</p>
            {content.experience && content.history !== content.management && <p className="mt-3">{content.history}</p>}
            {content.observation && (content.experience || content.history !== content.management) && <p className="mt-3">{content.observation}</p>}
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.route}</h2>
            <ol className="list-decimal space-y-2 pl-6">
              <li>{content.access}</li>
              <li><strong>{content.name}</strong> · {content.address}. {content.routeStep || note.answer}</li>
              {routeNext && themed && <li>{themed.legs[themedIndex][1][locale]}</li>}
              <li>
                {copy.more} · <a className="underline" href={`/${locale}/nearby/${nextStop.slug}`}>{nextStop[locale].name}</a>
                {' · '}<a className="underline" href={nextDirections}>{copy.onFoot}</a>
              </li>
            </ol>
          </section>
          {nearbyRoutes.map((route) => {
            const index = route.stops.findIndex((stop) => stop.slug === slug);
            if (index < 0) return null;
            const labels = routeCopy[locale];
            const next = route.stops[index + 1];
            return (
              <nav key={route.slug} aria-label={route.title[locale]} className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
                <h2 className="text-xl font-semibold"><a className="underline" href={`/${locale}${routePath(route.slug)}`}>{route.title[locale]}</a> · {index + 1}/{route.stops.length}</h2>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {[{ stop: route.stops[index - 1], label: labels.back }, { stop: next, label: labels.next }].map(({ stop, label }) => (
                    stop && <a key={stop.slug} className="underline" href={`/${locale}/nearby/${stop.slug}`}>{label} · {stop[locale].name}</a>
                  ))}
                  {next && <a className="underline" href={routeLeg(place, next)}>{labels.map}</a>}
                </div>
              </nav>
            );
          })}
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.rules}</h2>
            <p>{labels.rulesByTerrain[guide.terrain]}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.photoSpots}</h2>
            <p>{content.photoSpot}</p>
            <p className="mt-2 text-sm">{copy.photo} · <a className="underline" href={place.photoSource || place.source}>{place.photoSource ? new URL(place.photoSource).hostname : copy.source}</a></p>
            {place.extraImages.map((src) => (
              <figure key={src} className="mt-4">
                <img className="max-h-[32rem] w-full rounded-xl object-contain" src={src} loading="lazy" alt={content.name} />
                <figcaption className="mt-2 text-sm">{content.name} · <a className="underline" href={place.additionalPhotoSource || place.photoSource || place.source}>{place.additionalPhotoSource || place.photoSource ? copy.photo : copy.source}</a></figcaption>
              </figure>
            ))}
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{labels.stay}</h2>
            <p>{labels.stayByArea[guide.area]}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.reviews}</h2>
            {place.votes > 0 && (
              <p className="mb-2">{place.rating.toLocaleString(locale)} / 5 · {place.votes.toLocaleString(locale)} {copy.votes} · {ratingSource} · {ratingDate}</p>
            )}
            <a className="underline" href={maps}>{copy.ratingPrompt}</a>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.access}</h2>
            <p className="mb-2">{content.access}</p>
            <p className="mb-3">{content.address}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a className="underline" href={maps}>{copy.map}</a>
              <a className="underline" href={directions}>{copy.fromMonument}</a>
            </div>
            <iframe className="mt-4 h-72 w-full rounded-xl" loading="lazy" title={content.name}
              src={`https://maps.google.com/maps?q=${place.latitude},${place.longitude}&z=17&output=embed`}
              referrerPolicy="strict-origin-when-cross-origin" />
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">{copy.faq}</h2>
            <details className="border-b py-3" style={{ borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-medium">{note.question}</summary>
              <p className="mt-2">{note.answer}</p>
            </details>
            {content.visitorFaq?.map(({ question, answer }) => (
              <details key={question} className="border-b py-3" style={{ borderColor: 'var(--border-color)' }}>
                <summary className="cursor-pointer font-medium">{question}</summary>
                <p className="mt-2">{answer}</p>
              </details>
            ))}
            {copy.q.map((question, index) => (
              <details key={question} className="border-b py-3" style={{ borderColor: 'var(--border-color)' }}>
                <summary className="cursor-pointer font-medium">{question}</summary>
                <p className="mt-2">{answers[index]} {index === 1 && <a className="underline" href={visitorUrl}>{labels.visitorLink}</a>}
                  {index === 2 && feeUrl && <a className="underline" href={feeUrl}>{labels.ticketDetails}</a>}</p>
              </details>
            ))}
            <details className="border-b py-3" style={{ borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-medium">{copy.photoQuestion}</summary>
              <p className="mt-2">{content.photoSpot}</p>
            </details>
            <details className="border-b py-3" style={{ borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-medium">{copy.onward}</summary>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {nearby.map((entry) => (
                  <li key={entry.slug}><a className="underline" href={`/${locale}/nearby/${entry.slug}`}>{entry[locale].name}</a></li>
                ))}
              </ul>
            </details>
          </section>
          <nav aria-label={copy.more}>
            <h2 className="mb-3 text-2xl font-bold">{copy.more}</h2>
            <ul className="mb-5 grid gap-2 sm:grid-cols-3">
              {nearby.map((entry) => (
                <li key={entry.slug}>
                  <a className="underline" href={`/${locale}/nearby/${entry.slug}`}>{entry[locale].name}</a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-5">
            <a className="underline" href={`/${locale}/nearby`}>{copy.nearby}</a>
            <a className="underline" href={`/${locale}`}>{copy.home}</a>
            <a className="underline" href={place.source}>{copy.source}</a>
            </div>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
