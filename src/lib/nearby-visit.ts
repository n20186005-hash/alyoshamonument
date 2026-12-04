import notes from './nearby-visit-data.json';
import type { Locale } from '@/i18n/routing';

type Terrain = 'museum' | 'outdoor' | 'hill' | 'worship' | 'closed';
type Area = 'old' | 'center' | 'south' | 'west';
type Detail = { highlight: string; question: string; answer: string };
type Guide = Record<Locale, Detail> & { terrain: Terrain; area: Area };
export const visitNotes = notes as Record<string, Guide>;

export const visitCopy = {
  zh: {
    kind: '景点类型', transit: '公共交通导航',
    types: { museum: '博物馆与展览', outdoor: '露天遗迹与步行空间', hill: '山坡步道与观景', worship: '宗教建筑', closed: '历史建筑外观' },
    explore: '探索景点', highlights: '景区特色', discover: '历史、建筑与参观体验', transport: '交通方式', rules: '游览须知', stay: '住宿建议',
    visitorLink: '查看场馆开放与入场安排', ticketDetails: '查看完整票价与入场安排',
    rulesByTerrain: {
      museum: '把室内展览排在闭馆前，连走几馆时先看午休和最后售票时间。遇到展柜或地面展品，按馆内标识拍摄，并给其他观众留出通道。',
      outdoor: '沿公共步道或指定观览区看景。留意上下层之间的台阶或高差，在护栏内侧停步取景。',
      hill: '上坡和石铺路段适合穿鞋底抓地的鞋。雨后放慢脚步，沿开放步道行走，拍照时避开墙顶和遗址边缘。',
      worship: '这里有宗教活动。入内时保持安静，避开礼拜动线；想拍室内或信众，先向现场人员询问。',
      closed: '把这一站安排为街边建筑观览，从人行道取景，给办公出入口留出通道。',
    },
    stayByArea: {
      old: '想把宅邸和画廊排在早上，可住老城下缘或卡帕纳一带，再步行上坡。带拉杆箱时，订房前看最后一段是否有石板坡道或台阶。',
      center: '主要沿步行街游览，可住罗马体育场广场和卡帕纳周边。晚上回住处也要走这段时，优先选离主步行街入口近的住宿。',
      south: '想早上先逛中央广场和马赛克展馆，可住中央广场或沙皇西美昂花园附近。带行李时优先看临街入口，逛老城时再步行上坡。',
      west: '把布纳吉卡山和西侧博物馆排在同一天，可住鲁斯基大道与赫里斯托·达诺夫街之间，向西接登山步道、向东接市中心。',
    },
  },
  en: {
    kind: 'Attraction type', transit: 'Public transport directions',
    types: { museum: 'Museums and exhibitions', outdoor: 'Open-air sights and walking spaces', hill: 'Hillside walks and views', worship: 'Places of worship', closed: 'Historic exterior' },
    explore: 'Explore the attraction', highlights: 'Highlights', discover: 'History, architecture and what to look for', transport: 'Transport options',
    rules: 'Visitor tips', stay: 'Where to stay', visitorLink: 'See venue hours and access', ticketDetails: 'See prices and admission details',
    rulesByTerrain: {
      museum: 'Plan indoor stops before closing, checking midday breaks and last ticket sales if visiting several venues. Follow the signs around cases and floor displays, and keep the aisle clear when taking photos.',
      outdoor: 'Stay on public paths or designated viewing areas. Watch for steps and changes in level, and stop on the public side of railings to take photos.',
      hill: 'Wear shoes with grip for the uphill and stone-paved stretches. Slow down after rain, follow open paths and keep clear of wall tops and ruin edges when taking photos.',
      worship: 'This is a place of worship. Keep voices low inside and leave the way clear during services. Ask staff before photographing interiors or people.',
      closed: 'Treat this as an exterior stop. Take photos from the pavement and leave the administrative entrance clear.',
    },
    stayByArea: {
      old: 'For a morning of house museums and galleries, stay near the lower edge of the Old Town or Kapana and walk uphill. With wheeled luggage, check whether the last stretch to the door has cobblestones or steps.',
      center: 'For the main pedestrian street, look around the Roman Stadium square and Kapana. If you will return on foot after dinner, look for a property close to an entrance to the pedestrian area.',
      south: 'For an early visit to Central Square and the mosaic sites, base yourself near Central Square or Tsar Simeon Garden. Look for a street-level entrance with luggage and save the uphill Old Town walk for sightseeing.',
      west: 'To pair Bunardzhika Hill with the museums on the west side of the centre, look between Ruski Boulevard and Hristo G. Danov Street. Start west for the hill paths or east for the centre.',
    },
  },
  bg: {
    kind: 'Вид на обекта', transit: 'Маршрут с обществен транспорт',
    types: { museum: 'Музеи и изложби', outdoor: 'Открити обекти и пешеходни пространства', hill: 'Хълмове и гледки', worship: 'Храмове', closed: 'Историческа фасада' },
    explore: 'Разгледайте обекта', highlights: 'Акценти', discover: 'История, архитектура и какво да видите', transport: 'Варианти за придвижване',
    rules: 'Съвети за посетители', stay: 'Къде да отседнете', visitorLink: 'Работно време и достъп', ticketDetails: 'Цени и условия за вход',
    rulesByTerrain: {
      museum: 'Подредете посещенията на закрито преди затваряне. При няколко обекта съобразете обедните почивки и последната продажба на билети. Спазвайте указанията за снимане и оставяйте проход покрай витрините.',
      outdoor: 'Използвайте обществените алеи или обозначените места за оглед. Внимавайте за стъпала и различни нива и снимайте откъм достъпната страна на парапетите.',
      hill: 'Носете обувки с грайфер за наклона и каменната настилка. След дъжд вървете по-бавно, спазвайте маркираните алеи и стойте далеч от ръбовете на зидовете.',
      worship: 'Това е действащ храм. Пазете тишина и оставяйте проход при служби. Попитайте на място, преди да снимате интериора или хората.',
      closed: 'Планирайте оглед отвън. Снимайте от тротоара и оставете административния вход свободен.',
    },
    stayByArea: {
      old: 'За сутрин с къщи музеи и галерии отседнете в ниската част на Стария град или в Капана и се качете пеша. С куфар на колела проверете дали до входа има калдъръм или стъпала.',
      center: 'За разходки по Главната потърсете място около Римския стадион и Капана. За връщане пеша вечер изберете настаняване близо до вход към пешеходната зона.',
      south: 'За ранен старт към форума и мозайките отседнете около площад „Централен“ или Цар-Симеоновата градина. С багаж търсете вход откъм улицата и оставете изкачването за разходката в Стария град.',
      west: 'За Бунарджика и музеите западно от центъра потърсете настаняване между бул. „Руски“ и ул. „Христо Г. Данов“. Пътеките към хълма са на запад, а центърът – на изток.',
    },
  },
};
