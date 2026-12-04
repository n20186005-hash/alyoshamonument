import data from './nearby-data.json';
import { routing, type Locale } from '@/i18n/routing';

export const places = data;
export const siteUrl = 'https://www.alyoshamonument.com';

export const nearbyCopy = {
  en: {
    route: 'Walking route', tickets: 'View ticket options', nearby: 'Nearby attractions', home: 'Alyosha Monument', map: 'Open in Google Maps', address: 'Location',
    operator: 'Management', hours: 'Hours', admission: 'Admission', visit: 'Plan your visit', info: 'Visitor information',
    access: 'Getting there', reviews: 'Visitor ratings', votes: 'votes', source: 'Visit Plovdiv', photo: 'Photo',
    more: 'Continue exploring', faq: 'Frequently asked questions', ratingDate: 'Snapshot: 4 December 2026',
    hoursPrompt: 'See the visitor information for opening times and the last entry.', feePrompt: 'Check the current admission and ticket options before setting out.',
    ratingPrompt: 'Open this location on Google Maps to read recent visitor reviews.',
    intro: 'Pair a walk up Bunardzhika Hill with Roman ruins, house museums and public spaces around central Plovdiv.',
    q: ['Where is the entrance?', 'When should I go?', 'How do tickets work?', 'What should I look for?', 'Where can I read visitor reviews?'],
  },
  zh: {
    route: '步行路线', tickets: '查看票种', nearby: '周边景点', home: '阿廖沙纪念碑', map: '在 Google 地图中打开', address: '地点',
    operator: '管理主体', hours: '开放时间', admission: '门票', visit: '游览建议', info: '基础信息',
    access: '交通指南', reviews: '游客评价', votes: '票', source: '普罗夫迪夫旅游局', photo: '照片',
    more: '继续探索', faq: '常见问题', ratingDate: '评分记录于 2026 年 12 月 4 日',
    hoursPrompt: '出发前查看游览信息，留意开放时段和最晚入场时间。', feePrompt: '出发前查看票价和可选票种。',
    ratingPrompt: '打开此地点的 Google 地图，查看游客近期留言。',
    intro: '登上布纳尔吉卡山后，到普罗夫迪夫市中心逛罗马遗址、历史宅邸和公共绿地。',
    q: ['入口在哪里？', '什么时候去合适？', '门票怎么买？', '有哪些值得留意的细节？', '在哪里看游客评价？'],
  },
  bg: {
    route: 'Пешеходен маршрут', tickets: 'Вижте билетите', nearby: 'Забележителности наблизо', home: 'Паметник „Альоша“', map: 'Отвори в Google Карти', address: 'Местоположение',
    operator: 'Стопанисване', hours: 'Работно време', admission: 'Вход', visit: 'Съвети за посещение', info: 'Информация за посетители',
    access: 'Как да стигнете', reviews: 'Оценки на посетители', votes: 'гласа', source: 'Visit Plovdiv', photo: 'Снимка',
    more: 'Още места за посещение', faq: 'Често задавани въпроси', ratingDate: 'Оценка към 4 декември 2026 г.',
    hoursPrompt: 'Проверете работното време и часа за последно влизане преди посещение.', feePrompt: 'Проверете актуалните цени и видовете билети.',
    ratingPrompt: 'Отворете мястото в Google Карти, за да прочетете последните отзиви.',
    intro: 'Съчетайте разходката до Бунарджика с римски останки, къщи музеи и паркове в центъра на Пловдив.',
    q: ['Къде е входът?', 'Кога да отида?', 'Как се купуват билети?', 'Какво да разгледам отблизо?', 'Къде да прочета отзиви?'],
  },
} satisfies Record<Locale, object>;

export function nearbyAlternates(locale: Locale, path: string) {
  return {
    canonical: `${siteUrl}/${locale}${path}`,
    languages: Object.fromEntries([
      ...routing.locales.map((language) => [language, `${siteUrl}/${language}${path}`]),
      ['x-default', `${siteUrl}/${routing.defaultLocale}${path}`],
    ]),
  };
}

export function placeMap(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query + ', Пловдив')}`;
}
