document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const basePlan = (typeof TRAVEL_DATA !== 'undefined' && TRAVEL_DATA) || (typeof PLAN_A_DATA !== 'undefined' && PLAN_A_DATA);
  if (!basePlan) return;
  // ภาษาอังกฤษ: วางข้อความจาก data.en.js ทับ data.js; array จับคู่ตาม id / dayNum ถ้ามี ไม่อย่างนั้นตามตำแหน่ง; ช่องที่ไม่มีคำแปลใช้ข้อความไทย
  const itemKey = item => item && typeof item === 'object' ? (item.id ?? item.dayNum) : undefined;
  const overlayText = (base, extra) => {
    if (Array.isArray(base) && Array.isArray(extra)) return base.map((item, i) => { const key = itemKey(item); const match = key !== undefined ? extra.find(entry => itemKey(entry) === key) : extra[i]; return match === undefined ? item : overlayText(item, match); });
    if (base && typeof base === 'object' && extra && typeof extra === 'object') { const out = { ...base }; Object.keys(extra).forEach(key => { out[key] = overlayText(base[key], extra[key]); }); return out; }
    return extra ?? base;
  };
  const plans = { th: basePlan, en: typeof PLAN_A_EN !== 'undefined' ? overlayText(basePlan, PLAN_A_EN) : basePlan };
  let plan = basePlan;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { day: 1, page: 'daily', category: 'all', query: '', currency: 'JPY', lang: 'th', routes: true, mapStyle: 'google', tiles: null, map: null, markerGroup: null, routeGroup: null, markers: new Map(), toastTimer: null };
  // ข้อความของหน้าเว็บสองภาษา: index.html อ้าง key ผ่าน data-i18n / data-i18n-html / data-i18n-aria / data-i18n-placeholder
  const UI = {
    th: {
      docTitle: 'Kyoto Trip Handbook · 1–6 ธันวาคม 2026', docDescription: 'Kyoto Trip Handbook · แผนเที่ยวเกียวโต อูจิ นารา และโอซาก้า 1–6 ธันวาคม 2026',
      brandLabel: 'Kyoto handbook หน้าแรก', edition: '1–6 ธันวาคม 2026', heroCopy: 'เกียวโต · ชาที่อูจิ · กวางที่นารา · หนึ่งวันในโอซาก้า',
      baseLabel: 'บ้านของเราในทริปนี้', baseNights: '5 คืน · ใกล้ Kyoto Station<br>1–6 ธันวาคม 2026', findPlaceArrow: 'ค้นหาสถานที่ ↗',
      navLabel: 'หมวดข้อมูล', navDaily: 'แผนรายวัน', navEssentials: 'ข้อมูลทริป', navFood: 'ร้านอาหาร', navBudget: 'งบประมาณ',
      chooseDay: 'เลือกวัน', overview: 'ภาพรวมทั้งทริป', dayTabsLabel: 'เลือกวันเดินทาง', itinerary: 'แผนการเดินทาง', mapJump: 'ดูแผนที่ ↓',
      searchPlaceholder: 'ค้นหาในวันที่เลือก…', searchLabel: 'ค้นหาในวันที่เลือกหรือภาพรวม', clearSearch: 'ล้าง', clearSearchLabel: 'ล้างคำค้น', copyDay: 'คัดลอกแผนวันนี้', filtersLabel: 'กรองตามหมวด',
      searchScope: 'ค้นหาชื่อสถานที่ รายละเอียด การเดินทาง และค่าใช้จ่ายในวันที่เลือก หรือทั้งทริปเมื่อดูภาพรวม',
      routeToday: 'เส้นทางวันนี้', fareTitle: 'งบรถสาธารณะ / คน', fareNote: 'ประมาณการตามแผน รวม Haruka ตามวันที่ระบุ<br>ไม่รวมแท็กซี่',
      mapTitle: 'แผนที่ประกอบ', mapNote: 'จุดและเส้นเชื่อมใช้เพื่อดูภาพรวมเท่านั้น', mapLabel: 'แผนที่สถานที่เที่ยว', mapFallback: 'แผนที่ต้องใช้อินเทอร์เน็ต ข้อมูลและแผนรายวันยังใช้งานได้',
      baseMap: 'แผนที่ฐาน', showRoutes: 'เส้นเชื่อมประกอบ (ไม่ใช่เส้นทางรถจริง)', backupTitle: 'ถ้าช้า หรือเหนื่อย', backupLink: 'ดูแผนสำรองทั้งหมด ↓',
      essentialsTitle: 'เรื่องที่ต้องรู้ก่อนออกเดินทาง', foodTitle: 'ร้านใกล้ที่พัก เลือกตามคิวและแรง', budgetTitle: 'เตรียมงบให้เที่ยวได้สบาย',
      budgetIntro: 'แสดงต่อคนและรวม 2 คน · ไม่รวมเที่ยวบิน ค่าห้อง และช้อปปิ้ง · ตัวเลขบาทคำนวณจากเรทที่กรอกด้านล่าง ไม่ใช่เรทที่ร้านแลกเงินหรือบัตรให้จริง',
      rateTitle: 'เรทแลกเปลี่ยน', rateReset: 'คืนค่าเริ่มต้น', rateHelp: 'กรอกเป็นบาทต่อ 1 เยน ตามที่ร้านแลกเงินหรือแอปธนาคารแสดง เช่น 0.212 · ค่าจะถูกจำไว้ในเบราว์เซอร์นี้',
      langButton: 'EN', langButtonLang: 'en', langButtonLabel: 'Switch to English',
      themeDark: 'ธีมมืด', themeLight: 'ธีมสว่าง', currencyLabel: currency => `สกุลเงินปัจจุบัน ${currency}; กดเพื่อสลับ`,
      today: 'วันนี้', month: 'ธ.ค.', all: 'ทั้งหมด', found: count => `พบ ${count} จุดที่ตรงกับการค้นหาหรือตัวกรอง`,
      dayFare: fare => `งบรถ ${fare} / คน`, routeChecked: 'เส้นทางรถตรวจ 19 พ.ย. 2026 · ดูชานชาลาและป้ายหน้ารถจริงก่อนขึ้น',
      noMatch: 'ไม่พบจุดที่ตรงกับการค้นหาหรือตัวกรอง', resetFilters: 'ล้างการค้นหาและตัวกรอง',
      overviewDate: 'KYOTO · UJI · NARA · OSAKA · 1–6 ธันวาคม 2026', overviewNote: 'เดินทางช้าได้ ตัดกิจกรรมเสริมได้ และรักษาเวลาเดินทางสำคัญของแต่ละวัน',
      noDesc: 'ดูรายละเอียดจากแหล่งข้อมูลของสถานที่', remember: 'ข้อควรจำ', moreDetails: 'รายละเอียดเพิ่มเติม', optional: 'เสริม:',
      transportLabel: 'การเดินทาง:', checkRoute: 'ตรวจเส้นทางจริง', costLabel: 'ค่าใช้จ่าย:', asSpent: 'ตามจริง',
      showOnMap: 'แสดงบนแผนที่', navigateGoogle: 'นำทาง Google Maps', navigate: 'นำทาง', findPlace: 'ค้นหาสถานที่', source: 'แหล่งข้อมูล', placeInfo: 'ข้อมูลสถานที่', moreInfo: 'ข้อมูลเพิ่มเติม',
      modes: { walk: 'เดิน', train: 'รถไฟ', subway: 'Subway', bus: 'บัส', shuttle: 'ชัทเทิล' }, walk: 'เดิน', min: 'นาที',
      returnLeg: 'ขากลับ', changeAt: station => `เปลี่ยนสายที่ ${station}`, howToGet: 'วิธีไปจุดนี้',
      overviewRail: 'ภาพรวม · Kyoto / Uji / Nara / Osaka', overviewBackup: 'เลือกวันด้านบนเพื่ออ่านเส้นทาง เวลาเตือน และแผนสำรองรายวัน', stop: 'จุด',
      mapExpand: 'ขยาย', mapShrink: 'ย่อ', mapExpandLabel: 'ขยายแผนที่', mapShrinkLabel: 'ย่อแผนที่',
      outbound: 'ขาไป', inbound: 'ขากลับ', outboundNote: 'ไปสุวรรณภูมิคืนวันที่ 30 พ.ย. และเผื่อเวลา Shuttle ที่ KIX T2', peachTimetable: 'ตารางฤดูหนาว Peach · ฉบับ 21 ต.ค. 2026',
      inboundNote: 'เป้าหมายถึง T2 ไม่เกิน 16:00; ตรวจใบจองและขั้นตอนเช็คอินล่าสุด', flightTimetable: 'ตารางเที่ยวบิน', hotelSite: 'เว็บไซต์โรงแรม',
      checklistTitle: 'ก่อนเดินทาง · เช็กลิสต์', alternativesTitle: 'สถานที่ทดแทน · เลือกแทน ไม่เพิ่มทุกแห่ง', contingenciesTitle: 'แผนสำรองรายวัน',
      restaurantNote: 'เวลาเดินเป็นค่าประมาณ ร้านบางแห่งอยู่คนละฝั่งสถานีหรือภายในห้าง โปรดเผื่อเวลาเดินและตรวจวันเปิด/คิว',
      budgetRows: ['รถสาธารณะ รวม Haruka', 'อาหารและคาเฟ่', 'ค่าเข้าชม + CHAZUNA + Kaiyukan', 'ภาษีที่พัก · 400 × 5 คืน', 'รวมก่อนเงินสำรอง', 'เงินสำรอง', 'รวมพร้อมเงินสำรอง'],
      people: count => `${count} คน`, perPersonNight: '/ คน / คืน', taxTitle: 'ภาษีที่พัก Kyoto',
      taxText: 'มีผลตั้งแต่ 1 มี.ค. 2026; คิดจากราคาที่พักต่อคนต่อคืนตามฐานเมือง. ค่าห้อง 119,510 ÷ 5 คืน ÷ 2 คน ≈ 11,951 JPY/คน/คืน จึงเสีย 400 × 5 คืน = 2,000 JPY/คน จ่ายที่โรงแรม.',
      optionsTitle: 'ตัวเลือกที่ยังไม่รวมทั้งหมด',
      optionsText: (base, kaiyukan, chazuna, withChazuna) => `ฐานค่าเข้า ${base}: Tofukuji 1,000 + Kiyomizu 500 + Byodoin 700 + Todaiji 800 + Tenryuji Garden 500 + Kinkakuji 500 + Shimogamo เข้าสักการะฟรี + Eikando Night 1,000 + Kaiyukan งบเผื่อ ${kaiyukan}; รวม CHAZUNA ${chazuna} (ราคาจริง) เป็น ${withChazuna}.`,
      phoenixExtra: amount => `Phoenix Hall เพิ่ม ${amount}`,
      maxAdmissions: amount => `งบสูงสุด ${amount} รวม Phoenix Hall และค่าเข้า Tenshukaku 1,200 JPY ตามสมมติฐาน Kaiyukan 3,500 JPY ซึ่งต้องปรับตามราคาจริง; ยังไม่รวม Nishinomaru; หักค่าเข้า Ginkakuji ออกแล้วและเก็บ Kinkakuji ตามแผน`,
      reserveText: 'เงินสำรองรองรับค่าใช้จ่ายเพิ่มบางส่วนเท่านั้น. ไม่รวมเที่ยวบิน ค่าห้อง และช้อปปิ้ง.',
      rateSummary: range => `งบพร้อมสำรองต่อคน ${range}`, rateGroup: (people, range) => ` · รวม ${people} คน ${range}`,
      rateCustom: ' · ใช้เรทที่กรอกเอง', rateDefault: ' · ค่าเริ่มต้น (อ้างอิง 6 พ.ย. 2026)',
      copyFare: fare => `งบรถโดยประมาณ ${fare} JPY / คน`, copied: 'คัดลอกแผนแล้ว', copyFailed: 'คัดลอกไม่ได้ · เลือกและคัดลอกข้อความด้วยตนเอง', copySelected: 'เลือกข้อความแล้ว · คัดลอกด้วยตนเอง'
    },
    en: {
      docTitle: 'Kyoto Trip Handbook · 1–6 December 2026', docDescription: 'Kyoto Trip Handbook · a plan for Kyoto, Uji, Nara and Osaka, 1–6 December 2026',
      brandLabel: 'Kyoto handbook home', edition: '1–6 December 2026', heroCopy: 'Kyoto · tea in Uji · deer in Nara · a day in Osaka',
      baseLabel: 'Our home for this trip', baseNights: '5 nights · near Kyoto Station<br>1–6 December 2026', findPlaceArrow: 'Find place ↗',
      navLabel: 'Sections', navDaily: 'Daily plan', navEssentials: 'Trip info', navFood: 'Restaurants', navBudget: 'Budget',
      chooseDay: 'Choose a day', overview: 'Whole trip', dayTabsLabel: 'Choose a travel day', itinerary: 'Itinerary', mapJump: 'View map ↓',
      searchPlaceholder: 'Search this day…', searchLabel: 'Search the selected day or the whole trip', clearSearch: 'Clear', clearSearchLabel: 'Clear search', copyDay: "Copy this day's plan", filtersLabel: 'Filter by category',
      searchScope: 'Searches place names, details, transport and costs for the selected day, or the whole trip in the overview',
      routeToday: "Today's route", fareTitle: 'Transit budget / person', fareNote: 'Plan estimate, incl. Haruka on the days it is used<br>Excludes taxis',
      mapTitle: 'Map', mapNote: 'Pins and lines are for orientation only', mapLabel: 'Map of places', mapFallback: 'The map needs an internet connection; the daily plans and trip info still work',
      baseMap: 'Base map', showRoutes: 'Connecting lines (not actual routes)', backupTitle: 'If late or tired', backupLink: 'See all backup plans ↓',
      essentialsTitle: 'What to know before you go', foodTitle: 'Near the hotel: pick by queue and energy', budgetTitle: 'A budget for an easy trip',
      budgetIntro: 'Per person and for 2 people · excludes flights, room and shopping · baht figures use the rate entered below, not the rate a money changer or card actually gives',
      rateTitle: 'Exchange rate', rateReset: 'Reset to default', rateHelp: 'Enter baht per 1 yen as shown by a money changer or banking app, e.g. 0.212 · saved in this browser',
      langButton: 'ไทย', langButtonLang: 'th', langButtonLabel: 'เปลี่ยนเป็นภาษาไทย',
      themeDark: 'Dark', themeLight: 'Light', currencyLabel: currency => `Current currency ${currency}; tap to switch`,
      today: 'Today', month: 'Dec', all: 'All', found: count => `${count} stops match the search or filter`,
      dayFare: fare => `Transit ${fare} / person`, routeChecked: 'Routes checked 19 Nov 2026 · check the actual platform and train sign before boarding',
      noMatch: 'No stops match the search or filter', resetFilters: 'Clear search and filters',
      overviewDate: 'KYOTO · UJI · NARA · OSAKA · 1–6 December 2026', overviewNote: "Go slowly, drop the optional extras, and protect each day's key travel times",
      noDesc: "See the venue's own information", remember: 'Remember', moreDetails: 'More details', optional: 'Optional:',
      transportLabel: 'Getting there:', checkRoute: 'Check the actual route', costLabel: 'Cost:', asSpent: 'As spent',
      showOnMap: 'Show on map', navigateGoogle: 'Directions (Google Maps)', navigate: 'Directions', findPlace: 'Find place', source: 'Source', placeInfo: 'Place info', moreInfo: 'More info',
      modes: { walk: 'Walk', train: 'Train', subway: 'Subway', bus: 'Bus', shuttle: 'Shuttle' }, walk: 'Walk', min: 'min',
      returnLeg: 'Return', changeAt: station => `Change at ${station}`, howToGet: 'How to get here',
      overviewRail: 'Overview · Kyoto / Uji / Nara / Osaka', overviewBackup: 'Pick a day above to see its route, timing warnings and backup plan', stop: 'Stop',
      mapExpand: 'Expand', mapShrink: 'Shrink', mapExpandLabel: 'Expand map', mapShrinkLabel: 'Shrink map',
      outbound: 'Outbound', inbound: 'Return', outboundNote: 'Go to Suvarnabhumi on the night of 30 Nov and allow time for the shuttle at KIX T2', peachTimetable: 'Peach winter timetable · 21 Oct 2026 edition',
      inboundNote: 'Aim to reach T2 by 16:00; check your booking and the latest check-in steps', flightTimetable: 'Flight timetable', hotelSite: 'Hotel website',
      checklistTitle: 'Before you go · checklist', alternativesTitle: "Alternatives · swap one in, don't add them all", contingenciesTitle: 'Daily backup plans',
      restaurantNote: 'Walking times are estimates; some places are on the other side of the station or inside a mall, so allow time to walk and check opening days and queues',
      budgetRows: ['Public transport incl. Haruka', 'Food and cafés', 'Admissions + CHAZUNA + Kaiyukan', 'Accommodation tax · 400 × 5 nights', 'Total before reserve', 'Reserve', 'Total with reserve'],
      people: count => `${count} people`, perPersonNight: '/ person / night', taxTitle: 'Kyoto accommodation tax',
      taxText: 'In effect from 1 Mar 2026; based on the room rate per person per night as the city defines it. Room 119,510 ÷ 5 nights ÷ 2 people ≈ 11,951 JPY/person/night, so the tax is 400 × 5 nights = 2,000 JPY/person, paid at the hotel.',
      optionsTitle: 'Options not fully included',
      optionsText: (base, kaiyukan, chazuna, withChazuna) => `Base admissions ${base}: Tofukuji 1,000 + Kiyomizu 500 + Byodoin 700 + Todaiji 800 + Tenryuji Garden 500 + Kinkakuji 500 + Shimogamo free to worship + Eikando Night 1,000 + Kaiyukan allowance ${kaiyukan}; adding CHAZUNA ${chazuna} (actual price) makes ${withChazuna}.`,
      phoenixExtra: amount => `Phoenix Hall extra ${amount}`,
      maxAdmissions: amount => `Upper budget ${amount} includes Phoenix Hall and Tenshukaku 1,200 JPY, assuming Kaiyukan at 3,500 JPY, to be adjusted to the actual price; Nishinomaru not included; Ginkakuji admission removed and Kinkakuji kept as planned`,
      reserveText: 'The reserve covers only some extra spending. Excludes flights, room and shopping.',
      rateSummary: range => `Budget with reserve per person ${range}`, rateGroup: (people, range) => ` · ${people} people ${range}`,
      rateCustom: ' · your own rate', rateDefault: ' · default (as of 6 Nov 2026)',
      copyFare: fare => `Transit estimate ${fare} JPY / person`, copied: 'Plan copied', copyFailed: "Couldn't copy · select and copy the text yourself", copySelected: 'Text selected · copy it yourself'
    }
  };
  const t = key => UI[state.lang][key] ?? UI.th[key];
  const allDays = () => plan.days.slice().sort((a, b) => a.dayNum - b.dayNum);
  const currentDay = () => allDays().find(day => day.dayNum === state.day);
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const formatNumber = value => Number(value).toLocaleString('en-US');
  const root = document.documentElement;
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage unavailable */ } }
  };
  const PAGES = ['daily', 'essentials', 'food', 'budget'];
  // วันของทริปตามเวลาญี่ปุ่น; คืน null เมื่อวันนี้อยู่นอกช่วงทริป
  const tripDayToday = () => {
    if (!plan.tripStartDate) return null;
    try {
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
      const dayNum = Math.round((Date.parse(today) - Date.parse(plan.tripStartDate)) / 864e5) + 1;
      return plan.days.some(day => day.dayNum === dayNum) ? dayNum : null;
    } catch (_) { return null; }
  };
  const todayNum = tripDayToday();
  const defaultDay = todayNum || 1;
  const moneyRange = (min, max) => {
    const convert = value => state.currency === 'JPY' ? value : Math.round(value * plan.exchangeRate);
    return `${state.currency === 'JPY' ? '' : '≈ '}${formatNumber(convert(min))}${max !== min ? `–${formatNumber(convert(max))}` : ''} ${state.currency}`;
  };
  function syncUrl() {
    const query = new URLSearchParams();
    if (state.page !== 'daily') query.set('page', state.page);
    if (state.day !== defaultDay) query.set('day', state.day === 0 ? 'all' : String(state.day));
    const search = query.toString();
    try { history.replaceState(null, '', `${location.pathname}${search ? `?${search}` : ''}${location.hash}`); } catch (_) { /* file URLs can refuse history changes */ }
  }
  // เรทแลกเปลี่ยน: ค่าเริ่มต้นจาก data.js; ผู้ใช้กรอกเองได้ที่หน้างบประมาณ และจำไว้ใน localStorage
  const RATE_KEY = 'kyoto-handbook-rate';
  const CHECKLIST_KEY = 'kyoto-handbook-checklist';
  const CURRENCY_KEY = 'kyoto-handbook-currency';
  const MAP_KEY = 'kyoto-handbook-map';
  const THEME_KEY = 'kyoto-handbook-theme';
  const LANG_KEY = 'kyoto-handbook-lang';
  const defaultRate = Number(plan.exchangeRate) || 0.212;
  const validRate = value => Number.isFinite(value) && value >= 0.1 && value <= 0.5;
  const applyRate = value => { plans.th.exchangeRate = value; plans.en.exchangeRate = value; };
  const saveRate = value => { try { if (value === defaultRate) localStorage.removeItem(RATE_KEY); else localStorage.setItem(RATE_KEY, String(value)); } catch (error) { /* storage unavailable */ } };
  try { const saved = Number(localStorage.getItem(RATE_KEY)); if (localStorage.getItem(RATE_KEY) !== null && validRate(saved)) applyRate(saved); } catch (error) { /* storage unavailable */ }
  const fmt = jpy => state.currency === 'JPY' ? `${formatNumber(jpy)} JPY` : `≈ ${formatNumber(Math.round(jpy * plan.exchangeRate))} THB`;
  const costText = cost => state.currency === 'JPY' ? String(cost || t('asSpent')) : String(cost || t('asSpent')).replace(/([\d,]+)(?:\s*[–-]\s*([\d,]+))?\s*JPY/gi, (_, low, high) => `≈ ${formatNumber(Math.round(Number(low.replace(/,/g, '')) * plan.exchangeRate))}${high ? `–${formatNumber(Math.round(Number(high.replace(/,/g, '')) * plan.exchangeRate))}` : ''} THB`);
  const navUrl = checkpoint => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(checkpoint.navigationQuery || `${checkpoint.lat},${checkpoint.lng}`)}`;
  const isMapLink = url => String(url || '').startsWith('https://www.google.com/maps/');
  const mapSearchUrl = checkpoint => {
    if (isMapLink(checkpoint.link)) return checkpoint.link;
    const query = checkpoint.navigationQuery || (Number.isFinite(checkpoint.lat) && Number.isFinite(checkpoint.lng) ? `${checkpoint.lat},${checkpoint.lng}` : checkpoint.name);
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };
  const checkpointMatches = cp => (state.category === 'all' || cp.category === state.category) && (!state.query || `${cp.name} ${cp.jpName || ''} ${cp.desc} ${cp.transportInfo} ${cp.cost || ''} ${transitText(cp)}`.toLocaleLowerCase().includes(state.query));
  const safeLink = (url, label) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;

  function showToast(message) {
    const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }
  function setPage(name) {
    state.page = name; syncUrl();
    $$('.page').forEach(page => { page.hidden = page.id !== `page-${name}`; });
    $$('.main-nav button').forEach(button => { if (button.dataset.page === name) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
    if (name === 'daily' && state.map) setTimeout(() => state.map.invalidateSize(), 80);
  }
  function renderDayTabs() {
    const host = $('#dayTabs');
    const firstRender = !host.children.length;
    if (firstRender) {
      allDays().forEach(day => {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'day-tab'; button.dataset.day = String(day.dayNum);
        const weekday = day.date.match(/\(([^)]+)\)/)?.[1];
        button.innerHTML = `<small>DAY ${day.dayNum} · ${escapeHTML(day.date.split(' ')[0])} ${escapeHTML(t('month'))}${weekday ? ` · ${escapeHTML(weekday)}` : ''}${day.dayNum === todayNum ? ` · <b>${escapeHTML(t('today'))}</b>` : ''}</small><strong>${escapeHTML(day.short || day.theme || '')}</strong>`;
        button.addEventListener('click', () => selectDay(day.dayNum)); host.append(button);
      });
    }
    $$('.day-tab', host).forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.day) === state.day)));
    // on load only: bring the selected day into view in the swipeable row (phones); later taps leave the row where it is
    const active = $('.day-tab[aria-pressed=true]', host);
    if (firstRender && active && host.scrollWidth > host.clientWidth) host.scrollLeft += active.getBoundingClientRect().left - host.getBoundingClientRect().left - 16;
    $('#overviewToggle').setAttribute('aria-pressed', String(state.day === 0));
  }
  function renderFilters() {
    const host = $('#categoryFilters');
    if (!host.children.length) {
      const options = [['all', t('all')], ...Object.entries(plan.categories).map(([key, item]) => [key, item.name])];
      options.forEach(([key, label]) => {
        const button = document.createElement('button'); button.type = 'button'; button.dataset.category = key; button.textContent = label;
        button.addEventListener('click', () => { state.category = key; renderFilters(); renderTimeline(); renderMap(); }); host.append(button);
      });
    }
    $$('button', host).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));
  }
  function announceResults(count) {
    const status = $('#resultStatus'); if (!status) return;
    status.textContent = state.query || state.category !== 'all' ? t('found')(count) : '';
  }
  function renderTimeline() {
    const host = $('#timeline'); host.replaceChildren();
    if (state.day === 0) { renderOverview(host); return; }
    const day = currentDay(); if (!day) return;
    const intro = document.createElement('header'); intro.className = 'day-intro';
    intro.innerHTML = `<div class="date">DAY ${day.dayNum} / ${escapeHTML(day.date)} · ${escapeHTML(t('dayFare')(fmt(day.totalFareJPY)))}</div><h2>${escapeHTML(day.title)}</h2><p class="route-summary">${escapeHTML(t('routeChecked'))}</p>`; host.append(intro);
    const notice = document.createElement('aside'); notice.className = 'critical-note'; notice.innerHTML = `<strong>${escapeHTML(day.critical || '')}</strong>${escapeHTML(day.risk || '')}`; host.append(notice);
    const shown = day.checkpoints.filter(checkpointMatches).sort((a, b) => a.order - b.order);
    shown.forEach(cp => host.append(makeCheckpoint(day, cp)));
    announceResults(shown.length);
    if (!shown.length) host.insertAdjacentHTML('beforeend', `<div class="empty-state"><p>${escapeHTML(t('noMatch'))}</p><button type="button" class="text-button" id="resetFilters">${escapeHTML(t('resetFilters'))}</button></div>`);
    const reset = $('#resetFilters', host); if (reset) reset.addEventListener('click', clearFilters);
  }
  function renderOverview(host) {
    const intro = document.createElement('header'); intro.className = 'day-intro'; intro.innerHTML = `<div class="date">${escapeHTML(t('overviewDate'))}</div><h2>${escapeHTML(t('overview'))}</h2><p class="route-summary">${escapeHTML(t('overviewNote'))}</p>`; host.append(intro);
    let visibleCount = 0;
    allDays().forEach(day => {
      const checkpoints = day.checkpoints.filter(checkpointMatches).sort((a, b) => a.order - b.order); if (!checkpoints.length) return;
      visibleCount += checkpoints.length;
      const wrap = document.createElement('section'); wrap.className = 'overview-day'; wrap.innerHTML = `<header class="day-intro"><div class="date">DAY ${day.dayNum} · ${escapeHTML(day.date)} · ${escapeHTML(t('dayFare')(fmt(day.totalFareJPY)))}</div><h2>${escapeHTML(day.title)}</h2></header>`;
      const note = document.createElement('aside'); note.className = 'critical-note'; note.innerHTML = `<strong>${escapeHTML(day.critical || '')}</strong>${escapeHTML(day.risk || '')}`; wrap.append(note);
      checkpoints.forEach(cp => wrap.append(makeCheckpoint(day, cp)));
      host.append(wrap);
    });
    announceResults(visibleCount);
    if (!visibleCount) host.insertAdjacentHTML('beforeend', `<div class="empty-state"><p>${escapeHTML(t('noMatch'))}</p><button type="button" class="text-button" id="resetFilters">${escapeHTML(t('resetFilters'))}</button></div>`);
    const reset = $('#resetFilters', host); if (reset) reset.addEventListener('click', clearFilters);
  }
  function makeCheckpoint(day, cp) {
    const card = document.createElement('article'); card.className = 'timeline-card'; card.id = `card-${cp.id}`;
    const cat = plan.categories[cp.category];
    // สรุป = ช่วงแรกของ desc (คั่นด้วย ;) หรือ cp.summary ถ้ากำหนดไว้; ส่วนที่เหลืออยู่ใน "รายละเอียดเพิ่มเติม" โดยไม่ซ้ำกับสรุป
    const fullDescription = cp.desc || t('noDesc');
    const parts = fullDescription.split(/[;；]\s*/).map(part => part.trim()).filter(Boolean);
    let summary = cp.summary || parts[0] || fullDescription;
    let rest = cp.summary ? parts : parts.slice(1);
    if (!cp.summary && summary.length > 170) {
      const cutAt = summary.lastIndexOf(' ', 160);
      if (cutAt > 60) { rest = [`… ${summary.slice(cutAt + 1)}`, ...rest]; summary = `${summary.slice(0, cutAt)} …`; }
    }
    const warning = cp.warning ? `<p class="checkpoint-warning"><strong>${escapeHTML(t('remember'))}</strong>${escapeHTML(cp.warning)}</p>` : '';
    const more = rest.length ? `<details><summary>${escapeHTML(t('moreDetails'))}</summary><ul class="long-detail">${rest.map(part => `<li>${escapeHTML(part)}</li>`).join('')}</ul></details>` : '';
    const options = (cp.optionalActivities || []).map(item => `<span class="optional-tag">${escapeHTML(t('optional'))} ${escapeHTML(item)}</span>`).join(' ');
    const choice = cp.choiceNote ? `<p class="choice-note">${escapeHTML(cp.choiceNote)}</p>` : '';
    card.innerHTML = `<div class="time-col">${escapeHTML(cp.time)}<br><span>${escapeHTML(cat?.name || '')}</span></div><div class="stop-card"><h3>${escapeHTML(cp.name)}</h3>${cp.jpName ? `<p class="jp">${escapeHTML(cp.jpName)}</p>` : ''}<p class="desc">${escapeHTML(summary)}</p>${options ? `<div class="activity-options">${options}</div>` : ''}${choice}${warning}${more}${transitHTML(cp)}<div class="stop-meta">${cp.transit ? '' : `<span>${escapeHTML(t('transportLabel'))} ${escapeHTML(cp.transportInfo || t('checkRoute'))}</span>`}${cp.cost ? `<span>${escapeHTML(t('costLabel'))} ${escapeHTML(costText(cp.cost))}</span>` : ''}</div><div class="stop-actions"><button type="button" data-map-id="${escapeHTML(cp.id)}">${escapeHTML(t('showOnMap'))}</button>${safeLink(navUrl(cp), t('navigateGoogle'))}${safeLink(mapSearchUrl(cp), t('findPlace'))}${cp.link && !isMapLink(cp.link) ? safeLink(cp.link, t('source')) : ''}${(cp.bookingLinks || []).map(item => safeLink(item.url, item.label)).join('')}</div></div>`;
    $('[data-map-id]', card).addEventListener('click', () => focusCheckpoint(cp)); return card;
  }
  const legText = leg => leg.mode === 'walk' ? `${t('walk')} ~${leg.min} ${t('min')} · ${leg.from} → ${leg.to}${leg.tip ? ` (${leg.tip})` : ''}` : `${leg.line}: ${leg.from} → ${leg.to} · ~${leg.min} ${t('min')} · ${[leg.board, leg.dir, leg.tip].filter(Boolean).join(' · ')}`;
  const transitText = cp => (cp.transit || []).map(legText).join(' ');
  const shortLine = line => line.replace(/s*[぀-ヿ一-鿿].*$/, '');
  // transit = ขาเดินทางจากจุดก่อนหน้ามาถึงจุดนี้; ขาที่ต่อกันโดยไม่เดินคั่น = เปลี่ยนสายที่สถานีนั้น
  function transitHTML(cp) {
    const legs = cp.transit || []; if (!legs.length) return '';
    const footer = cp.transportInfo ? `<p class="transit-note">${escapeHTML(cp.transportInfo)}</p>` : '';
    if (legs.every(leg => leg.mode === 'walk')) return `<p class="transit-walk"><span class="transit-mode mode-walk">${escapeHTML(t('walk'))}</span>${legs.map(leg => escapeHTML(`~${leg.min} ${t('min')} · ${leg.from} → ${leg.to}${leg.tip ? ` · ${leg.tip}` : ''}`)).join('<br>')}</p>`;
    const chain = legs.map(leg => leg.mode === 'walk' ? `${t('walk')} ${leg.min}′` : shortLine(leg.line)).join(' → ');
    const steps = legs.map((leg, i) => {
      const prev = legs[i - 1];
      const marker = leg.back ? `<li class="transit-marker">${escapeHTML(t('returnLeg'))}</li>` : (prev && prev.mode !== 'walk' && leg.mode !== 'walk' ? `<li class="transit-marker">${escapeHTML(t('changeAt')(leg.from))}</li>` : '');
      const body = leg.mode === 'walk'
        ? `<span class="transit-route">~${escapeHTML(String(leg.min))} ${escapeHTML(t('min'))} · ${escapeHTML(leg.from)} → ${escapeHTML(leg.to)}</span>`
        : `<strong>${escapeHTML(leg.line)}</strong><span class="transit-route">${escapeHTML(leg.from)} → ${escapeHTML(leg.to)} · ~${escapeHTML(String(leg.min))} ${escapeHTML(t('min'))}</span><span class="transit-dir">${escapeHTML([leg.board, leg.dir].filter(Boolean).join(' · '))}</span>`;
      return `${marker}<li class="transit-leg"><span class="transit-mode mode-${escapeHTML(leg.mode)}">${escapeHTML(t('modes')[leg.mode] || leg.mode)}</span><div class="transit-body">${body}${leg.tip ? `<span class="transit-tip">${escapeHTML(leg.tip)}</span>` : ''}</div></li>`;
    }).join('');
    return `<details class="transit"><summary><span class="transit-label">${escapeHTML(t('howToGet'))}</span> ${escapeHTML(chain)}</summary><ol class="transit-steps">${steps}</ol>${footer}</details>`;
  }
  function clearFilters() { state.category = 'all'; state.query = ''; $('#searchInput').value = ''; $('#clearSearch').hidden = true; renderFilters(); renderTimeline(); renderMap(); }
  // ถ้าเลื่อนผ่านแท็บวัน (แท็บติดอยู่บนสุด) ให้เลื่อนกลับมาให้เนื้อหาเริ่มต่อจากแท็บพอดี ไม่ขึ้นสุดหน้า
  function scrollToDayContent() {
    const tabs = $('#dayTabs'), content = $('#planColumn');
    const target = window.scrollY + content.getBoundingClientRect().top - tabs.offsetHeight - 8;
    if (window.scrollY <= target) return;
    // CSS ตั้ง scroll-behavior:smooth ไว้ จึงปิดชั่วคราวเพื่อเลื่อนทันที (ไม่ใช้ behavior:'instant' เพราะเบราว์เซอร์เก่าอาจ throw)
    const root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto'; window.scrollTo(0, Math.max(0, target)); root.style.scrollBehavior = prev;
  }
  function selectDay(day) { state.day = day; syncUrl(); renderDayTabs(); renderTimeline(); renderRail(); renderMap(); if (state.map) fitMap(); scrollToDayContent(); }
  function renderRail() {
    if (state.day === 0) { $('#routeList').innerHTML = `<li><span>06</span><span>${escapeHTML(t('overviewRail'))}</span></li>`; $('#dayFare').textContent = state.currency === 'JPY' ? formatNumber(plan.totalICCardCostJPY) : formatNumber(Math.round(plan.totalICCardCostJPY * plan.exchangeRate)); $('#fareUnit').textContent = state.currency; $('#contingencySummary').textContent = t('overviewBackup'); return; }
    const day = currentDay(); if (!day) return;
    $('#routeList').innerHTML = day.checkpoints.map((cp, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><span>${escapeHTML(cp.name)}</span></li>`).join('');
    $('#dayFare').textContent = state.currency === 'JPY' ? formatNumber(day.totalFareJPY) : formatNumber(Math.round(day.totalFareJPY * plan.exchangeRate)); $('#fareUnit').textContent = state.currency;
    $('#contingencySummary').textContent = plan.contingencies?.find(item => item.title.toLowerCase().includes(`day ${day.dayNum}`))?.detail || day.risk || '';
  }
  function initializeMap() {
    const mapHost = $('#map');
    if (!mapHost) return;
    if (typeof L === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; script.async = true;
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; script.crossOrigin = '';
      script.onload = () => createMap();
      script.onerror = () => { mapHost.hidden = true; $('#mapFallback').hidden = false; };
      document.head.append(script);
      return;
    }
    createMap();
  }
  function createMap() {
    const mapHost = $('#map');
    try {
      state.map = L.map(mapHost, { zoomControl: true, scrollWheelZoom: false }).setView([34.9858, 135.7588], 11);
      if ($('.map-section').classList.contains('expanded')) state.map.scrollWheelZoom.enable();
      setTileLayer();
      state.markerGroup = L.layerGroup().addTo(state.map); state.routeGroup = L.layerGroup().addTo(state.map);
      setTimeout(() => state.map.invalidateSize(), 100); renderMap();
    } catch (_) { mapHost.hidden = true; $('#mapFallback').hidden = false; }
  }
  // แผนที่ฐาน 2 แบบ: Google Maps และ Esri World Street Map (ไม่ต้องใช้ API key และไม่บล็อกเมื่อเปิดจากไฟล์ในเครื่อง)
  function setTileLayer() {
    if (!state.map) return;
    if (state.tiles) state.tiles.remove();
    state.tiles = state.mapStyle === 'esri'
      ? L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>' })
      : L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=en', { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'], attribution: '&copy; <a href="https://maps.google.com" target="_blank" rel="noopener">Google Maps</a>' });
    $('#mapFallback').hidden = true;
    state.tiles.on('tileerror', () => { $('#mapFallback').hidden = false; });
    state.tiles.on('load', () => { $('#mapFallback').hidden = true; });
    state.tiles.addTo(state.map); state.tiles.bringToBack();
  }
  function visibleDays() { return state.day === 0 ? allDays() : allDays().filter(day => day.dayNum === state.day); }
  function renderMap() {
    if (!state.map || !state.markerGroup || !state.routeGroup) return;
    state.markerGroup.clearLayers(); state.routeGroup.clearLayers(); state.markers.clear();
    visibleDays().forEach(day => {
      if (state.routes && day.routeCoords?.length > 1) L.polyline(day.routeCoords, { color: day.color || '#b0341f', weight: 2, opacity: .65, dashArray: '5 7' }).addTo(state.routeGroup);
      day.checkpoints.forEach((cp, index) => {
        if (!checkpointMatches(cp)) return;
        if (!Number.isFinite(cp.lat) || !Number.isFinite(cp.lng)) return;
        const number = index + 1;
        const label = state.day === 0 ? `${day.dayNum}-${number}` : String(number);
        const icon = L.divIcon({ className: 'numbered-marker', html: `<span>${escapeHTML(label)}</span>`, iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16] });
        const marker = L.marker([cp.lat, cp.lng], { icon, title: `Day ${day.dayNum} · ${t('stop')} ${number} · ${cp.name}` }).bindPopup(`<strong>Day ${day.dayNum} · ${escapeHTML(t('stop'))} ${number}: ${escapeHTML(cp.name)}</strong><br>${escapeHTML(cp.time)}<br>${safeLink(navUrl(cp), t('navigate'))} · ${safeLink(mapSearchUrl(cp), t('findPlace'))}${cp.link && !isMapLink(cp.link) ? ` · ${safeLink(cp.link, t('source'))}` : ''}`);
        marker.addTo(state.markerGroup); state.markers.set(cp.id, marker);
      });
    });
  }
  function fitMap() {
    if (!state.map) return; const points = [];
    visibleDays().forEach(day => day.checkpoints.filter(checkpointMatches).forEach(cp => { if (Number.isFinite(cp.lat) && Number.isFinite(cp.lng)) points.push([cp.lat, cp.lng]); }));
    if (points.length) state.map.fitBounds(points, { padding: [18, 18], maxZoom: 14 });
  }
  function setMapExpanded(expanded) {
    $('.map-section').classList.toggle('expanded', expanded);
    applyMapButtonLabel();
    if (state.map) {
      if (expanded) state.map.scrollWheelZoom.enable(); else state.map.scrollWheelZoom.disable();
      state.map.invalidateSize(); if (expanded) fitMap();
    }
  }
  function focusCheckpoint(cp) {
    const marker = state.markers.get(cp.id); if (marker && state.map) { state.map.setView([cp.lat, cp.lng], 15); marker.openPopup(); $('#mapPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  function renderEssentials() {
    const host = $('#essentialsContent'); const flight = plan.flightInfo; const hotel = plan.hotelInfo;
    const flights = `
      <div class="content-grid">
        <section class="info-card">
          <h3>${escapeHTML(t('outbound'))} · ${escapeHTML(flight.departure.flight)}</h3>
          <p>${escapeHTML(flight.departure.from)}
          ${escapeHTML(flight.departure.to)}
          ${escapeHTML(t('outboundNote'))}</p>
          ${safeLink(flight.sourceLink, t('peachTimetable'))}
        </section>
        <section class="info-card">
          <h3>${escapeHTML(t('inbound'))} · ${escapeHTML(flight.return.flight)}</h3>
          <p>${escapeHTML(flight.return.from)}
          ${escapeHTML(flight.return.to)}
          ${escapeHTML(t('inboundNote'))}</p>
          ${safeLink(flight.sourceLink, t('flightTimetable'))}
        </section>
        <section class="info-card">
          <h3>${escapeHTML(hotel.name)}</h3>
          <p>${escapeHTML(hotel.address)}
          ${escapeHTML(hotel.nights)} · ${escapeHTML(hotel.features)}</p>
          ${safeLink(hotel.sourceLink, t('hotelSite'))} · ${safeLink(hotel.mapLink, t('findPlace'))}
        </section>
      </div>`;
    const tips = (plan.travelTips || []).map(tip => `<section class="info-card"><h3>${escapeHTML(tip.title)}</h3><p>${escapeHTML(tip.desc)}</p>${tip.link ? safeLink(tip.link, tip.linkLabel || t('source')) : ''}${tip.secondaryLink ? ` · ${safeLink(tip.secondaryLink, tip.secondaryLinkLabel || t('moreInfo'))}` : ''}</section>`).join('');
    const checklist = plan.preTripChecklist || [];
    // จำรายการที่ติ๊กไว้ด้วยข้อความภาษาไทยใน data.js เพื่อให้ค่าเดิมยังใช้ได้และไม่หายเมื่อสลับภาษา
    const checklistKeys = plans.th.preTripChecklist || [];
    let checkedItems = [];
    try { checkedItems = JSON.parse(store.get(CHECKLIST_KEY) || '[]'); } catch (_) { checkedItems = []; }
    const alternatives = (plan.alternatives || []).map(item => `<li><strong>${escapeHTML(item.name)}</strong> — ${escapeHTML(item.replaces)}. ${escapeHTML(item.note)} ${safeLink(mapSearchUrl(item), t('findPlace'))}${item.link && !isMapLink(item.link) ? ` · ${safeLink(item.link, t('placeInfo'))}` : ''}</li>`).join('');
    const contingencies = (plan.contingencies || []).map(item => `<section class="info-card"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}</p></section>`).join('');
    host.innerHTML = `${flights}
      <section class="info-card">
        <h3>${escapeHTML(t('checklistTitle'))}</h3>
        <ul class="checklist">${checklist.map((item, index) => `<li><label><input type="checkbox" data-check="${index}"${checkedItems.includes(checklistKeys[index]) ? ' checked' : ''}>${escapeHTML(item)}</label></li>`).join('')}</ul>
      </section>
      <div class="content-grid">${tips}</div>
      <section class="info-card">
        <h3>${escapeHTML(t('alternativesTitle'))}</h3>
        <ul>${alternatives}</ul>
      </section>
      <h2>${escapeHTML(t('contingenciesTitle'))}</h2>
      <div class="content-grid">${contingencies}</div>`;
  }
  function renderRestaurants() {
    $('#restaurantNote').textContent = plan.nearbyRestaurantsNote || t('restaurantNote');
    const host = $('#restaurantContent'); const groups = new Map();
    (plan.nearbyRestaurants || []).forEach(item => { if (!groups.has(item.category)) groups.set(item.category, []); groups.get(item.category).push(item); });
    host.innerHTML = [...groups.entries()].map(([category, items]) => `<section class="info-card"><h3>${escapeHTML(category)}</h3>${items.map(item => `<p><strong>${escapeHTML(item.name)}</strong><br>${escapeHTML(item.walkTime)} · ${escapeHTML(item.desc)}<br>${safeLink(mapSearchUrl(item), t('findPlace'))}</p>`).join('<hr>')}</section>`).join('');
  }
  function renderBudget() {
    const data = plan.budget; const host = $('#budgetContent'); if (!data) return;
    const travelers = data.travelers || 1;
    const rows = [data.transport, data.meals, data.admissions, data.accommodationTax, data.beforeReserve, data.reserve, data.total].map((item, index) => [t('budgetRows')[index], item]);
    const budgetRows = rows.map(([label, item], index) => {
      return `<div class="budget-row ${index === rows.length - 1 ? 'total' : ''}">
        <span>${escapeHTML(label)}</span>
        <strong>${moneyRange(item.minJPY, item.maxJPY)}<span class="budget-group">${escapeHTML(t('people')(travelers))} ${moneyRange(item.minJPY * travelers, item.maxJPY * travelers)}</span></strong>
        <small>${escapeHTML(item.note || '')}</small>
      </div>`;
    }).join('');
    const taxBands = data.accommodationTaxBands.map(band =>
      `<li>${escapeHTML(band.threshold)} · ${fmt(band.amountJPY)} ${escapeHTML(t('perPersonNight'))}</li>`
    ).join('');
    host.innerHTML = `
      <div class="budget-table">${budgetRows}</div>
      <div class="budget-details">
        <section>
          <h3>${escapeHTML(t('taxTitle'))}</h3>
          <p>${escapeHTML(t('taxText'))}</p>
          <ul>${taxBands}</ul>
          ${safeLink('https://kyoto.travel/en/news/tax-change/', 'Kyoto City · Accommodation Tax')}
        </section>
        <section>
          <h3>${escapeHTML(t('optionsTitle'))}</h3>
          <p>${escapeHTML(t('optionsText')(fmt(data.admissionBaseJPY), fmt(data.kaiyukanEstimateJPY), fmt(data.chazunaJPY), fmt(data.admissionBaseJPY + data.chazunaJPY)))}</p>
          <ul>
            <li>${escapeHTML(t('phoenixExtra')(fmt(data.phoenixHallExtraJPY)))}</li>
            <li>${escapeHTML(t('maxAdmissions')(fmt(data.admissions.maxJPY)))}</li>
          </ul>
          <p>${escapeHTML(t('reserveText'))}</p>
        </section>
      </div>`;
  }
  let updateRateNote = () => {};
  function setupRateInput() {
    const input = $('#rateInput'); const note = $('#rateNote'); const reset = $('#rateReset');
    if (!input || !note) return;
    updateRateNote = () => {
      const rate = plan.exchangeRate; const total = plan.budget && plan.budget.total; const people = (plan.budget && plan.budget.travelers) || 1;
      const custom = rate !== defaultRate ? t('rateCustom') : t('rateDefault');
      note.textContent = (total ? t('rateSummary')(`${formatNumber(total.minJPY)}–${formatNumber(total.maxJPY)} JPY ≈ ${formatNumber(Math.round(total.minJPY * rate))}–${formatNumber(Math.round(total.maxJPY * rate))} THB`) + (people > 1 ? t('rateGroup')(people, `${formatNumber(total.minJPY * people)}–${formatNumber(total.maxJPY * people)} JPY ≈ ${formatNumber(Math.round(total.minJPY * people * rate))}–${formatNumber(Math.round(total.maxJPY * people * rate))} THB`) : '') : '') + ` (1 THB ≈ ${(1 / rate).toFixed(3)} JPY)${custom}`;
    };
    const rerenderAll = () => { renderTimeline(); renderRail(); renderBudget(); renderMap(); };
    input.value = String(plan.exchangeRate); updateRateNote();
    input.addEventListener('input', () => {
      const value = Number(input.value); const ok = input.value !== '' && validRate(value);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok) return;
      applyRate(value); saveRate(value); updateRateNote(); renderBudget();
    });
    input.addEventListener('change', () => {
      const value = Number(input.value);
      if (input.value === '' || !validRate(value)) { input.value = String(plan.exchangeRate); input.setAttribute('aria-invalid', 'false'); }
      updateRateNote(); rerenderAll();
    });
    reset.addEventListener('click', () => { applyRate(defaultRate); saveRate(defaultRate); input.value = String(defaultRate); input.setAttribute('aria-invalid', 'false'); updateRateNote(); rerenderAll(); });
  }
  async function copyDay() {
    const lines = ['Kyoto Trip Handbook'];
    const days = state.day === 0 ? allDays() : [currentDay()];
    days.filter(Boolean).forEach(day => {
      lines.push('', `DAY ${day.dayNum} · ${day.date}`, day.title, t('copyFare')(formatNumber(day.totalFareJPY)));
      day.checkpoints.forEach(cp => lines.push(`${cp.time} · ${cp.name}`, cp.desc, `${t('transportLabel')} ${cp.transportInfo}`, ...(cp.transit || []).map(leg => `  · ${legText(leg)}`), ...(cp.cost ? [`${t('costLabel')} ${cp.cost}`] : [])));
    });
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(lines.join('\n')); showToast(t('copied')); return; } } catch (_) { /* use fallback below for denied clipboard and file URLs */ }
    const textarea = document.createElement('textarea'); textarea.value = lines.join('\n'); textarea.setAttribute('readonly', ''); textarea.style.position = 'fixed'; textarea.style.opacity = '0'; document.body.append(textarea); textarea.select();
    try { const copied = document.execCommand('copy'); showToast(copied ? t('copied') : t('copyFailed')); if (!copied) { textarea.removeAttribute('readonly'); textarea.style.position = 'static'; textarea.style.opacity = '1'; textarea.focus(); } else textarea.remove(); } catch (_) { textarea.removeAttribute('readonly'); textarea.style.position = 'static'; textarea.style.opacity = '1'; textarea.focus(); showToast(t('copySelected')); }
  }

  $$('.main-nav button').forEach(button => button.addEventListener('click', () => setPage(button.dataset.page)));
  $$('[data-open-page]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); setPage(link.dataset.openPage); $('#page-essentials').scrollIntoView({ behavior: 'smooth' }); }));
  $('#overviewToggle').addEventListener('click', () => selectDay(0));
  $('#searchInput').addEventListener('input', event => { state.query = event.target.value.trim().toLocaleLowerCase(); $('#clearSearch').hidden = !state.query; renderTimeline(); renderMap(); });
  $('#clearSearch').addEventListener('click', clearFilters);
  $('#copyDay').addEventListener('click', copyDay);
  $('#showRoutes').addEventListener('change', event => { state.routes = event.target.checked; renderMap(); });
  $('#fitMap').setAttribute('aria-controls', 'map');
  applyMapButtonLabel();
  $('#fitMap').addEventListener('click', () => setMapExpanded(!$('.map-section').classList.contains('expanded')));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && $('.map-section').classList.contains('expanded')) { setMapExpanded(false); $('#fitMap').focus(); } });
  // ภาษา: ไทยเป็นค่าเริ่มต้นและจำค่าที่เลือกไว้; สลับแล้ววาดทุกส่วนใหม่โดยคงหน้า วัน ตัวกรอง และคำค้นไว้
  function applyStaticText() {
    root.lang = state.lang;
    document.title = t('docTitle');
    const description = $('meta[name="description"]'); if (description) description.content = t('docDescription');
    $$('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
    $$('[data-i18n-html]').forEach(element => { element.innerHTML = t(element.dataset.i18nHtml); });
    $$('[data-i18n-aria]').forEach(element => element.setAttribute('aria-label', t(element.dataset.i18nAria)));
    $$('[data-i18n-placeholder]').forEach(element => element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder)));
    const button = $('#langToggle'); button.textContent = t('langButton'); button.lang = t('langButtonLang'); button.setAttribute('aria-label', t('langButtonLabel'));
    if ($('#footerNote')) $('#footerNote').textContent = plan.footerNote || '';
  }
  function applyMapButtonLabel() {
    const expanded = $('.map-section').classList.contains('expanded'); const button = $('#fitMap');
    button.textContent = expanded ? t('mapShrink') : t('mapExpand');
    button.setAttribute('aria-label', expanded ? t('mapShrinkLabel') : t('mapExpandLabel'));
    button.setAttribute('aria-expanded', String(expanded));
  }
  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'th'; plan = plans[state.lang];
    applyStaticText(); applyMapButtonLabel(); applyTheme(root.classList.contains('dark')); applyCurrencyLabel();
  }
  $('#langToggle').addEventListener('click', () => {
    setLanguage(state.lang === 'en' ? 'th' : 'en'); store.set(LANG_KEY, state.lang);
    $('#dayTabs').replaceChildren(); $('#categoryFilters').replaceChildren();
    renderDayTabs(); renderFilters(); renderTimeline(); renderRail(); renderEssentials(); renderRestaurants(); renderBudget(); updateRateNote(); renderMap();
  });
  // เช็กลิสต์: จำรายการที่ติ๊กไว้ในเบราว์เซอร์นี้ โดยอ้างจากข้อความภาษาไทยของรายการ จึงใช้ร่วมกันได้ทั้งสองภาษา
  $('#essentialsContent').addEventListener('change', event => {
    if (!event.target.matches('[data-check]')) return;
    const keys = plans.th.preTripChecklist || [];
    store.set(CHECKLIST_KEY, JSON.stringify($$('[data-check]', event.currentTarget).filter(box => box.checked).map(box => keys[Number(box.dataset.check)])));
  });
  setLanguage(store.get(LANG_KEY) === 'en' ? 'en' : 'th');
  function applyTheme(dark) {
    root.classList.toggle('dark', dark);
    $('#themeToggle').setAttribute('aria-pressed', String(dark)); $('#themeToggle').textContent = dark ? t('themeLight') : t('themeDark');
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = dark ? '#111922' : '#eeefea';
  }
  // ธีมเริ่มต้นถูกตั้งโดยสคริปต์ใน <head> (ค่าที่บันทึกไว้ หรือค่าของระบบ) ก่อนหน้าเว็บวาดครั้งแรก
  applyTheme(root.classList.contains('dark'));
  $('#themeToggle').addEventListener('click', () => { const dark = !root.classList.contains('dark'); applyTheme(dark); store.set(THEME_KEY, dark ? 'dark' : 'light'); });
  function applyCurrencyLabel() {
    $('#currencyToggle').innerHTML = state.currency === 'JPY' ? 'JPY <span>↔</span> THB' : 'THB <span>↔</span> JPY';
    $('#currencyToggle').setAttribute('aria-label', t('currencyLabel')(state.currency));
  }
  $('#currencyToggle').addEventListener('click', () => { state.currency = state.currency === 'JPY' ? 'THB' : 'JPY'; store.set(CURRENCY_KEY, state.currency); applyCurrencyLabel(); renderTimeline(); renderRail(); renderBudget(); renderMap(); });
  $('#mapStyle').addEventListener('change', event => { state.mapStyle = event.target.value === 'esri' ? 'esri' : 'google'; store.set(MAP_KEY, state.mapStyle); setTileLayer(); });
  window.addEventListener('beforeprint', () => $$('details').forEach(details => { details.open = true; }));

  // คืนค่าสถานะที่จำไว้: สกุลเงินและแบบแผนที่จาก localStorage, หน้าและวันจาก URL (ถ้าไม่ระบุวัน ใช้วันนี้ระหว่างทริป)
  if (store.get(CURRENCY_KEY) === 'THB') state.currency = 'THB';
  if (store.get(MAP_KEY) === 'esri') state.mapStyle = 'esri';
  $('#mapStyle').value = state.mapStyle; applyCurrencyLabel();
  const params = new URLSearchParams(location.search);
  const dayParam = params.get('day');
  state.day = dayParam === 'all' ? 0 : plan.days.some(day => String(day.dayNum) === dayParam) ? Number(dayParam) : defaultDay;
  if ($('#footerNote')) $('#footerNote').textContent = plan.footerNote || '';
  renderDayTabs(); renderFilters(); renderTimeline(); renderRail(); renderEssentials(); renderRestaurants(); renderBudget(); setupRateInput(); initializeMap();
  setPage(PAGES.includes(params.get('page')) ? params.get('page') : 'daily');
  if ('serviceWorker' in navigator && window.isSecureContext && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache is optional */ });
});
