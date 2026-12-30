import { getLocale, getTranslations } from 'next-intl/server';

const forecastUrls = {
  bg: 'https://weather.bg/index.php?koiFail=tablitsi',
  en: 'https://weather.bg/1en/index.php?koiFail=tablitsi&lng=0',
};
const warningsUrl = 'https://weather.bg/obshtini/index.php?o=PDV&z=u';

export default async function WeatherSection() {
  const t = await getTranslations('weather');
  const locale = await getLocale();
  const forecastUrl = locale === 'bg' ? forecastUrls.bg : forecastUrls.en;

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-4" style={{ background: 'var(--accent)' }} />
        <p
          className="text-base leading-relaxed mb-10 max-w-3xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('subtitle')}
        </p>

        <ul className="weather-source gap-x-6 gap-y-3">
          <li>
            <a href={forecastUrl} rel="noreferrer">{t('forecastLink')}</a>
          </li>
          <li>
            <a href={warningsUrl} rel="noreferrer">{t('warningsLink')}</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
