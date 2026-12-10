import type { Locale } from '@/i18n/routing';
import { places, walkingMap } from './nearby';

type Localized = Record<Locale, string>;
type Route = { slug: string; title: Localized; intro: Localized; legs: [string, Localized][]; last: string };

const routes: Route[] = [
  {
    "slug": "small-basilica-to-youth-hill",
    "title": {
      "en": "Small Basilica to Youth Hill",
      "zh": "小巴西利卡至青年山",
      "bg": "От Малката базилика до Младежкия хълм"
    },
    "intro": {
      "en": "See the mosaics first, cross the garden, then allow daylight for the hill climb.",
      "zh": "先看马赛克，再穿过花园，把上山一段留在白天。",
      "bg": "Вижте първо мозайките, прекосете градината и оставете изкачването за светлата част на деня."
    },
    "legs": [
      [
        "small-basilica",
        {
          "en": "Follow Maria Luiza Boulevard west toward Central Square and enter the garden by the post office.",
          "zh": "沿玛丽亚·路易莎公主大道向西到中央广场，从邮局旁入园。",
          "bg": "Тръгнете на запад по булеварда до площад „Централен“ и влезте в градината край пощата."
        }
      ],
      [
        "tsar-simeon-garden",
        {
          "en": "Leave the garden on the west side and use the walking directions toward Lyuben Karavelov Street and the foot of Youth Hill.",
          "zh": "从花园西侧出去，按步行导航经柳本科·卡拉韦洛夫街走到青年山山脚。",
          "bg": "Излезте от западната страна на градината и следвайте маршрута към ул. „Любен Каравелов“ и подножието на хълма."
        }
      ]
    ],
    "last": "youth-hill"
  },
  {
    slug: 'roman-ruins-walk',
    title: { zh: '罗马遗址步行线', en: 'Roman Ruins Walk', bg: 'Пешеходен маршрут по римските руини' },
    intro: {
      zh: '从罗马体育场沿主步行街走到中央广场，再看地下通道里的古宅马赛克与主教大教堂。接着看小巴西利卡，最后经东门遗址上老城，走到古剧场。分段导航以各景点为终点，老城段有上坡和石板路。',
      en: 'Walk from the Roman Stadium along the main pedestrian street to Central Square, then visit the house mosaics in the underpass and the Bishop’s Basilica. See the Small Basilica before climbing into the Old Town from the Eastern Gate to the Ancient Theatre. The last leg has an uphill climb and cobblestones.',
      bg: 'Тръгнете от Римския стадион по Главната до площад „Централен“, после вижте мозайките в подлеза и Епископската базилика. След Малката базилика от Източната порта се качете в Стария град до Античния театър. Последният участък е по наклон и калдъръм.',
    },
    legs: [
      ['roman-stadium', { zh: '从罗马体育场广场沿亚历山大一世步行街向南走，经过市政厅，到中央邮局旁看广场遗迹。', en: 'Follow Knyaz Aleksandar I Street south past the municipality building to the forum by the Central Post Office.', bg: 'По „Княз Александър I“ вървете на юг покрай общината до форума при Централната поща.' }],
      ['roman-forum', { zh: '从中央广场朝沙皇鲍里斯三世大道走，找「考古」地下通道的入口，古宅马赛克展区在通道层。', en: 'Head toward Tsar Boris III Obedinitel Boulevard and enter the Archaeological Underpass for the house mosaics.', bg: 'Насочете се към бул. „Цар Борис III Обединител“ и влезте в Археологическия подлез за мозайките.' }],
      ['irene-mosaics', { zh: '从地下通道出来后，走到玛丽亚·路易莎公主大道 2 号，进入主教大教堂展馆。', en: 'Leave the underpass and continue to the basilica entrance at 2 Knyaginya Maria Luiza Boulevard.', bg: 'Излезте от подлеза и продължете до входа на базиликата на бул. „Княгиня Мария Луиза“ 2.' }],
      ['bishops-basilica', { zh: '沿玛丽亚·路易莎公主大道往东，到 31A 号参观小巴西利卡。', en: 'Follow Maria Luiza Boulevard east to the Small Basilica at 31A.', bg: 'Вървете на изток по бул. „Княгиня Мария Луиза“ до Малката базилика на № 31А.' }],
      ['small-basilica', { zh: '往老城东侧山脚走，在都主教帕纳雷特街 39–41 号附近看东门古道。', en: 'Head toward the eastern foot of the Old Town and look for the ancient road near 39–41 Metropolitan Panaret Street.', bg: 'Продължете към източното подножие на Стария град и потърсете античния път при „Митрополит Панарет“ 39–41.' }],
      ['eastern-gate', { zh: '从东门沿老城街道上坡，按步行导航到沙皇伊瓦伊洛街 4 号的古剧场入口。', en: 'Climb through the Old Town lanes and follow the walking directions to the theatre entrance at 4 Tsar Ivaylo Street.', bg: 'Качете се по улиците на Стария град до входа на театъра на „Цар Ивайло“ 4.' }],
    ],
    last: 'ancient-theatre',
  },
  {
    slug: 'old-town-houses-and-galleries',
    title: { zh: '老城宅邸与美术馆', en: 'Old Town Houses and Galleries', bg: 'Къщи и галерии в Стария град' },
    intro: {
      zh: '从萨博尔纳街下段一路上坡，先看保加利亚绘画、旧药房与圣像，再转入灿科·拉夫雷诺夫街和阿尔廷·吉迪科夫街，看商人宅邸和画廊。室内开放时段各有不同，按各站页面安排行程。',
      en: 'Walk uphill on Saborna Street for Bulgarian painting, a historic pharmacy and the icon collection. Then follow Tsanko Lavrenov and Artin Gidikov streets for merchants’ houses and galleries. Check the hours for each indoor stop before setting out.',
      bg: 'Качете се по „Съборна“ за българска живопис, стара аптека и икони. После продължете по „Цанко Лавренов“ и „Артин Гидиков“ към търговските къщи и галериите. Проверете работното време на всеки обект предварително.',
    },
    legs: [
      ['bulgarian-art-gallery', { zh: '沿萨博尔纳街从 14A 号上坡到 16 号，旧药房入口就在同一条街上。', en: 'Walk uphill along Saborna Street from 14A to the pharmacy entrance at 16.', bg: 'Качете се по „Съборна“ от 14А до входа на аптеката на номер 16.' }],
      ['hippocrates-pharmacy-museum', { zh: '继续沿同一条街向上走到 18 号的博亚季耶夫展馆。', en: 'Continue uphill on the same street to the Boyadzhiev exhibition at 18.', bg: 'Продължете нагоре по същата улица до експозицията на Бояджиев на номер 18.' }],
      ['zlatyu-boyadzhiev-gallery', { zh: '向君士坦丁与海伦娜教堂方向走，在萨博尔纳街 22 号进圣像展厅。', en: 'Walk toward Saints Constantine and Helena Church for the icon gallery at 22 Saborna Street.', bg: 'Тръгнете към църквата „Св. св. Константин и Елена“ за експозицията на „Съборна“ 22.' }],
      ['icon-gallery', { zh: '往希萨尔卡皮亚城门方向走，转到灿科·拉夫雷诺夫街 3 号。', en: 'Continue toward Hisar Kapia and turn onto Tsanko Lavrenov Street for number 3.', bg: 'Продължете към Хисар капия и завийте по „Цанко Лавренов“ към номер 3.' }],
      ['nedkovich-house', { zh: '往民族志博物馆的彩绘宅邸走，从斯托扬·乔马科夫医生街 2 号进院。', en: 'Head for the painted Ethnographic Museum house and use the courtyard entrance at 2 Dr Stoyan Chomakov Street.', bg: 'Насочете се към изписаната къща на Етнографския музей и влезте в двора от „Д-р Стоян Чомаков“ 2.' }],
      ['ethnographic-museum', { zh: '往君士坦丁·斯托伊洛夫街走，巴拉巴诺夫故居的入口在 57 号。', en: 'Walk toward Konstantin Stoilov Street for the Balabanov House entrance at 57.', bg: 'Поемете към „Константин Стоилов“ за входа на Балабановата къща на номер 57.' }],
      ['balabanov-house', { zh: '从巴拉巴诺夫故居转到阿尔廷·吉迪科夫街，下一处宅邸在 4 号。', en: 'Turn onto Artin Gidikov Street for the next house at 4.', bg: 'Завийте по „Артин Гидиков“ към следващата къща на номер 4.' }],
      ['hindliyan-house', { zh: '沿阿尔廷·吉迪科夫街继续到 11 号，在拉夫雷诺夫绘画和墨西哥艺术展馆收尾。', en: 'Continue along Artin Gidikov Street to 11 for the Lavrenov and Mexican art exhibitions.', bg: 'Продължете по „Артин Гидиков“ до номер 11 за експозициите на Лавренов и мексиканско изкуство.' }],
    ],
    last: 'tsanko-lavrenov-gallery',
  },
];

const bySlug = new Map(places.map((place) => [place.slug, place]));
export const nearbyRoutes = routes.map((route) => ({
  ...route,
  stops: [...route.legs.map(([slug]) => slug), route.last].map((slug) => {
    const place = bySlug.get(slug);
    if (!place) throw new Error(`Missing route stop: ${slug}`);
    return place;
  }),
}));

export const routePath = (slug: string) => `/nearby/routes/${slug}`;

export function routeLeg(from: (typeof places)[number], to: (typeof places)[number]) {
  return walkingMap(`${from.latitude},${from.longitude}`, `${to.latitude},${to.longitude}`);
}

export const routeCopy = {
  zh: { routes: '主题步行路线', back: '上一站', next: '下一站', map: '本段步行导航', source: '普罗夫迪夫旅游局老城步行导览' },
  en: { routes: 'Themed walking routes', back: 'Previous stop', next: 'Next stop', map: 'Walking directions for this leg', source: 'Visit Plovdiv Old Town walking guide' },
  bg: { routes: 'Тематични пешеходни маршрути', back: 'Предишна спирка', next: 'Следваща спирка', map: 'Пеша по този участък', source: 'Пешеходен маршрут на Visit Plovdiv' },
};
