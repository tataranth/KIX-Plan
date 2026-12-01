// English text for the handbook. Only text lives here: numbers, coordinates and links stay in data.js.
// app.js lays this object over PLAN_A_DATA when the page is in English. Any field missing here falls back to the Thai text.
// Arrays line up by position, except days (matched by dayNum) and checkpoints (matched by id).
// Transit legs line up by position: keep one entry per leg, {} for a leg with nothing to translate.
const PLAN_A_EN = {
  badge: "100% Kyoto Base (5 nights)",
  tripTitle: "🍁 Kyoto Trip [5 nights in Kyoto + Nara & Osaka day trips]",
  dateRange: "1–6 December 2026",
  budget: {
    transport: { note: "Includes Haruka 2,700 yen × 2 trips plus a daily allowance; excludes taxis" },
    meals: { note: "Excludes CHAZUNA, which is counted under admissions and tea activities" },
    admissions: { note: "Includes Tofukuji 1,000, CHAZUNA 2,800 and a Kaiyukan allowance of 3,500; the upper figure adds Phoenix Hall 300 and Tenshukaku 1,200" },
    accommodationTax: { note: "400 yen × 5 nights: room 119,510 yen ÷ 5 nights ÷ 2 people ≈ 11,951 yen/person/night, in the 6,000–20,000 band" },
    reserve: { note: "A partial buffer, not a guaranteed budget for optional activities" },
    accommodationTaxBands: [
      { threshold: "Under 6,000 yen" },
      { threshold: "6,000 to under 20,000 yen" },
      { threshold: "20,000 to under 50,000 yen" },
      { threshold: "50,000 to under 100,000 yen" },
      { threshold: "100,000 yen and over" }
    ]
  },

  footerNote: "Plan last updated 1 Dec 2026 · Information checked 14–30 Nov against the linked sources · Daily times are a planning frame, not booked departures · Check your bookings and notices before you go",

  preTripChecklist: [
    "Compare MM092/MM091 times, baggage and check-in rules with the latest booking",
    "Confirm with the hotel how luggage storage works before check-in and after check-out",
    "Day 4: CHAZUNA booked for 4 Dec, 14:45 session, 2 people, English, 5,600 yen paid; keep the PDF ticket (with QR) offline on your phone; refund if cancelled at least 1 day before; call 0774-24-2700 to ask how long the session runs",
    "Haruka: buy before leaving (the discount ticket can't be bought in Japan) 2,700 yen/trip; book the return to reach T2 by 16:00",
    "Day 2: book Wabiya Korekido's 12:00 lunch plan on Ikyu or call 075-532-3355 (Hisago has closed for good); dinner at Katsukura Sanjo has last orders at 20:30, so be inside before 20:30",
    "On the night of Day 1, check tenki.jp: if 2 Dec is rainy and 3 Dec is clear, swap Day 2 ↔ Day 3",
    "Buy the timed Kaiyukan e-ticket for 5 Dec, aiming for 14:00 (or 13:30) depending on availability; check the price and opening hours for that day before buying",
    "Day 3: call to check Taisho HANANA is open on Thursday 3 Dec (075-862-8771) as it closes irregularly; if you swap Day 2 ↔ Day 3, check Wednesday instead",
    "Day 6: ask the hotel about late check-out and storing luggage after check-out until about 12:00; finish packing on the night of Day 5",
    "Day 3: Shimogamo follows Kinkakuji; check the actual bus 205 times and the way back to Kyoto Station",
    "Set up VJW and each shop's refund method; check the tax-free layout at KIX T2 International; confirm goods before checking the bag that holds them",
    "Before each day, check the rain and train status, pick one or two key stops, and drop optional activities when running late"
  ],

  categories: {
    spot: { name: "Highlights" },
    nature: { name: "Autumn leaves & nature" },
    food: { name: "Local food & matcha" },
    shopping: { name: "Shopping & old markets" },
    transport: { name: "Transport / stations" }
  },

  hotelInfo: {
    address: "About 3 min walk from JR Kyoto Station Central Gate / about 1 min from Subway Exit A5",
    nights: "5 nights (1–6 Dec 2026)",
    features: "Check-in 15:00 / check-out 10:00; confirm luggage storage with the hotel"
  },

  flightInfo: {
    airline: "Peach Aviation • local times",
    departure: {
      from: "Suvarnabhumi (BKK) 01:10, Tuesday 1 Dec (go to the airport on the night of 30 Nov)",
      to: "Kansai Airport (KIX) Terminal 2 at 08:45"
    },
    return: {
      from: "Kansai Airport (KIX) Terminal 2 at 19:15, Sunday 6 Dec",
      to: "Suvarnabhumi (BKK) at 23:55 on the night of 6 Dec"
    },
    terminalNote: "Based on Peach's winter timetable of 21 Oct 2026; recheck times and baggage against your booking and latest notices. The plan doesn't depend on an aircraft type that may change"
  },

  travelTips: [
    { title: "Kaiyukan — book a date and time", desc: "5 Dec, aiming for 14:00 (or 13:30) depending on availability. Prices vary by day; budget 3,500 yen and check price and availability before buying. Tickets at the door may mean waiting for a slot; no re-entry once you leave", linkLabel: "Kaiyukan — prices and tickets" },
    {
      title: "Haruka and where to get tickets",
      desc: "The visitor discount ticket is 2,700 yen/trip, 5,400 yen return, and can't be bought in Japan; WEST QR needs registration and an online phone. Tap Use ticket at least 3 minutes before your booked train leaves or the seat is cancelled automatically (checked 23 Nov); JR-WEST Online/Exchange Order may need the ticket picked up or exchanged depending on the channel; don't start using it before the travel day"
    },
    {
      title: "IC card (ICOCA / Suica)",
      desc: "Works on most trains and buses under each operator's rules. Haruka is bought separately. Load about 3,000–5,000 yen to start and top up as you go"
    },
    {
      desc: "From the airport station walk to Aeroplaza 1F, then take the free shuttle to T2. The ride is about 7–9 minutes; allow about 30 minutes including walking and waiting",
      linkLabel: "KIX shuttle information"
    },
    {
      title: "Tax-free at KIX T2",
      desc: "Pay including tax at the shop first. Confirm export of the goods before checking the bag that holds them, using a Tax Refund Kiosk or VJW in the designated Wi-Fi area before security; if selected for inspection, take the goods to customs. The shop refunds by the method you registered",
      secondaryLinkLabel: "VJW — KIX supported"
    },
    {
      title: "Food at KIX T2",
      desc: "After security on the International side, 1F has 日本のごちそう (Nihon no Gochiso), open 05:30–22:25, last order 21:55: okonomiyaki, takoyaki and ramen (checked 23 Nov)"
    },
    { title: "Byodoin — inside Phoenix Hall", desc: "Day 4, Byodoin 13:30–14:20 before CHAZUNA: for inside Phoenix Hall, pick the 13:50 entry. Timed tickets are sold in the garden every 20 minutes (last 16:10), 35 people per entry, and can sell out; a missed entry can't be changed or refunded (checked 25 Nov)", linkLabel: "Byodoin — visitors per entry" },
    { title: "CHAZUNA — matcha grinding experience", desc: "Booked for 4 Dec, 14:45 session, 2 people, English. Be at the registration point by the entrance at 14:30 and show the QR on the ticket; 2,800 yen/adult including the tea museum ticket, paid; refund if cancelled at least 1 day before, none within 24 hours or for no-shows; open 09:00–17:00 with no regular closing day; session length not yet confirmed, ask on 0774-24-2700", linkLabel: "CHAZUNA — booking page", secondaryLinkLabel: "CHAZUNA — December schedule" },
    { title: "Autumn leaves — checked 1 Dec", desc: "Tofukuji at its best as of 30 Nov, expected to start falling around 6 Dec; Kiyomizu at its best since 24 Nov, falling from around 5 Dec; Eikando at its best since 23 Nov, falling from around 6 Dec, so Day 2 should still make it; Tenryuji / Arashiyama expected to start falling around 2 Dec, so 3 Dec is the tail end; no recent report for Shimogamo, which usually peaks early to mid December; these are forecasts, check conditions before each day" }
  ],

  alternatives: [
    { replaces: "Nishiki on Day 6 if tea matters more", note: "Pick one; buy tea or a quick drink 10:30–11:00 depending on the queue, then go to Isetan at the station; open 10:00–17:00, last order 16:30, closed the second Wednesday of the month, check special notices" },
    {
      replaces: "Kiyomizu on Day 2 if it rains or the hill is too much",
      note: "After Tofukuji, go to Kenninji (opens 10:00) instead of Kiyomizu / Asahido, then lunch, Inari as energy allows (only Senbon Torii if it rains), rest at the hotel and go to Eikando as planned; last entry 16:30, closes 17:00, admission 800 yen; no sutra-copying during the trip"
    },
    {
      replaces: "CHAZUNA on Day 4 if it can't be booked",
      note: "Uji city's tea house near Byodoin: usucha 1,500 yen, about 20–30 minutes, or a hands-on course 3,600 yen, about 40 minutes (book at least 3 days ahead). A time slot is required; pick one after reaching Uji around 13:20 that finishes before Byodoin's last entry at 17:15"
    }
  ],

  contingencies: [
    { title: "Day 1: rest first, evening as energy allows", detail: "Keep the 15:00 check-in and rest until about 17:30; Gion / Pontocho can be dropped entirely. If you arrive after 15:00, check in first and eat afterwards" },
    { title: "Day 2: Kiyomizu / Eikando", detail: "Reach Tofukuji before 08:30. After lunch, choose by energy: if up to it, do Inari (turn back at 14:00) and take JR back; if not, take City Bus 206 back to the hotel (you can do Inari on the morning of Day 6 instead); keep the nap at the hotel before the evening. Without a Wabiya Korekido booking, if the queue is over 30 minutes, switch to Gion Yorozuya (green onion udon)" },
    { title: "Day 2 ↔ Day 3: swap if Wednesday is rainy", detail: "Check tenki.jp on the night of Day 1. If 2 Dec is rainy and 3 Dec is clear, do Arashiyama / Kinkakuji on Wednesday and Tofukuji / Kiyomizu / Eikando on Thursday (both weekdays, so the same order works); the restaurants and Eikando's night opening run on both days" },
    { title: "Day 3: Shimogamo can be dropped", detail: "Keep Arashiyama → Randen → Kinkakuji as the core. If you leave Kinkakuji after 15:30, skip Shimogamo and return to Kyoto Station; queue for Taisho HANANA around 10:30, switch restaurants if the wait is over about 60 minutes, and drop dessert before pushing back the Randen" },
    { title: "Day 4: running late in Nara / Uji", detail: "Do Todaiji first; if late, cut Nigatsudo / Kasuga Taisha first. Take the JR Nara → Uji train by 12:45; if you reach Uji late, skip Byodoin first, register at CHAZUNA at 14:30, then visit Byodoin's garden after the session (last entry 17:15)" },
    { title: "Day 5: protect the Kaiyukan slot", detail: "If late, tired or in heavy rain, cut the castle park walk first and keep the Kaiyukan slot and a snack before going in; leave Dotonbori by 19:45; head back earlier if tired" },
    { title: "Day 6: cut the market before squeezing the airport", detail: "If tired or raining hard, skip Nishiki and go to Isetan from 10:00; check out before 10:00; leave the market by 11:00 and Isetan by 12:00, pick up bags and enter the station 12:00–13:00; in heavy rain or if Haruka has problems, drop the market and head for the airport straight away" }
  ],

  nearbyRestaurants: [
    {
      walkTime: "Hachijo Gate side",
      desc: "🍣 Conveyor-belt sushi by Hachijo Gate; allow time to cross the station from the hotel"
    },
    {
      walkTime: "Porta basement, Karasuma side",
      desc: "🍣 Conveyor-belt sushi with fish from Kanazawa, open 11:00–22:00 daily; long queues in the early evening"
    },
    {
      name: "Porta Dining (restaurants under Kyoto Station)",
      walkTime: "Porta, under the station",
      desc: "Food options under Kyoto Station; allow time to walk inside the station and check the queue and hours of your pick"
    },
    {
      walkTime: "4 min",
      desc: "🥩 Teppanyaki near Kyoto Station; check the location and opening hours before going"
    }
  ],
  nearbyRestaurantsNote: "Picks around the hotel and Kyoto Station. Walking times are estimates; some places are on the other side of the station (e.g. Hachijo / Avanti) or inside a mall, so allow time to walk and check opening days and queues",

  days: [
    {
      dayNum: 1,
      short: "Arrive & rest",
      critical: "Check in at 15:00, then rest until about 17:30",
      risk: "The evening is entirely optional; if still tired, eat near the hotel and keep resting",
      date: "1 Dec 2026 (Tue)",
      title: "Arrive KIX → eat near the station → check in / nap → Gion in the early evening if up to it",
      checkpoints: [
        { id: "pa-d1-1", name: "Arrive at KIX Terminal 2 (MM092)", desc: "Peach MM092 lands at 08:45 per the winter timetable; the time for immigration, baggage and connections is a buffer, not a guarantee", transportInfo: "T2 → free shuttle → Aeroplaza 1F / airport station → JR Haruka; take whichever train you can catch after the airport formalities", cost: "0 JPY (free shuttle)" },
        { id: "pa-d1-2", time: "approx. 12:15–12:45", name: "Drop bags at APA Hotel Kyoto Ekihigashi", desc: "Reach the hotel from JR Kyoto Station Central Gate, about 3 minutes on foot, or Subway Exit A5, about 1 minute; check-in 15:00, check-out 10:00, confirm luggage storage with the hotel", transportInfo: "Walk from Kyoto Station Central Gate / Subway Exit A5", cost: "0 JPY (check hotel policy)", warning: "Haruka WEST QR: tap Use ticket at least 3 minutes before your booked train leaves, or the seat is cancelled automatically", transit: [
          { line: "Free Shuttle Bus (free)", dir: "Toward Terminal 1 / Aeroplaza" },
          { from: "Aeroplaza 1F" },
          { dir: "Toward 京都 / Kyoto", tip: "Arrives at platform 30 at the far west end of the station; about 5–10 minutes' walk to Central Gate" },
          {}
        ] },
        { id: "pa-d1-3", time: "12:45–14:00 lunch / 14:00–15:00 rest", name: "Lunch at GYUKATSU Kyoto Katsugyu, then rest until check-in", desc: "Beef cutlet you sear yourself on a hot stone, with rice, at the Kyoto Ekimae branch in front of the station; arriving after 12:45 means a lunchtime queue, likely shorter on a Tuesday than at weekends. If the queue is over about 30 minutes, switch to Sushi no Musashi on the Hachijo Gate side or a restaurant in Porta; 14:00–15:00 sit and rest, no extra temples or shopping. You can ask for early room access but don't count on it; the map pin is the approximate station location, use the navigation link to find the restaurant", transportInfo: "Walk near the hotel and station; no Nishiki today", cost: "Meals as spent", choiceNote: "Queue over about 30 min → Sushi no Musashi / Porta", transit: [
          { to: "Katsugyu Kyoto Ekimae (in front of Kyoto Station)" }
        ] },
        { id: "pa-d1-4", name: "Check in, shower and nap", desc: "The main rest of the day. Check-in starts at 15:00 per the hotel; set an alarm and reassess your energy. Waking late is fine, just shorten or skip the evening", transportInfo: "Rest at the hotel", cost: "Room as booked" },
        { id: "pa-d1-5", time: "17:30–19:00 · if up to it", name: "Head to Gion / the Kamo River for a short walk", desc: "Allow 17:30–18:15 to get there, then choose a short walk in Gion or along the Kamo; drop it entirely if still tired. No climbing to Kiyomizu tonight. Respect no-entry and no-photo signs; stop at Gion Tsujiri only if it's open and the queue is short", transportInfo: "Public transport by the actual route, then a short walk", cost: "As spent", optionalActivities: ["Skip the evening entirely if tired", "Gion Tsujiri only if open and the queue is short"], transit: [
          {},
          { dir: "Toward 奈良 / Nara", board: "Platforms 8–10", tip: "Any train works: 普通 Local, 区間快速 Regional Rapid and みやこ路快速 Miyakoji Rapid all stop at Tofukuji (JR timetable, checked 1 Dec); the うれしート car needs a seat ticket" },
          { dir: "Toward 出町柳 / Demachiyanagi", tip: "Tap out on the JR side and tap in on the Keihan side within the same station" },
          { to: "Gion / Kamo riverside" }
        ] },
        { id: "pa-d1-6", name: "Dinner at Kappa Sushi in Pontocho, then back to the hotel", desc: "First choice is Kappa Sushi (かっぱ寿司), a small sushi bar in Pontocho, dinner 17:00–23:00, last order 22:30, open daily (gurunavi, checked 30 Nov), tel 075-213-4777, about 2,500–4,000 yen; don't book a meal that's hard to cancel. If the queue is long or it's full, pick another in the same area: Iroha Karuta Kiyamachi (いろはかるた 木屋町本店) obanzai / yakitori / kamameshi 17:00–24:00, about 3,000 yen, English menu; Kyoka Kiyomizu Kiyamachi (京家 きよみず 木屋町) obanzai 16:00–22:30, closed Mondays; Tanpopo (京.居酒家 たんぽぽ) obanzai izakaya in Pontocho, opens 17:00, irregular closing days; Chao Chao Sanjo Kiyamachi (餃子 ちゃおちゃお) cheap gyoza, long queue; back at the hotel around 20:00–20:45, or eat near the hotel and keep resting", transportInfo: "Travel as energy and the restaurant's location allow", cost: "Food approx. 2,500–4,000 JPY", choiceNote: "Kappa Sushi · long queue → Iroha Karuta / Kyoka Kiyomizu / Tanpopo / Chao Chao · tired → eat near the hotel", transit: [
          {},
          { dir: "Toward 淀屋橋 / Yodoyabashi" },
          { dir: "Toward 京都 / Kyoto" },
          {}
        ] }
      ]
    },
    {
      dayNum: 2,
      critical: "Reach Tofukuji before it opens at 08:30 · Kiyomizu / Eikando are the main stops · reach Eikando before 17:30",
      risk: "No break until after lunch. After lunch, choose Inari or the hotel depending on energy; Tofukuji and Kiyomizu get crowded by mid-morning",
      date: "2 Dec 2026 (Wed)",
      title: "Tofukuji → Kiyomizu → old streets → Inari (optional) → rest at the hotel → Eikando at night",
      checkpoints: [
        { id: "pa-d2-2", time: "08:05–09:45 · incl. travel", name: "Tofukuji — Tsutenkyo Bridge", desc: "Arrive before the gate opens at 08:30, as it gets very crowded in leaf season; stay on Tsutenkyo until about 09:45; autumn special opening 14 Nov–6 Dec: Tsutenkyo opens 08:30, last entry 16:00, admission 1,000 yen; the Hojo garden is a separate 600 yen ticket from 09:00, with no combined ticket this season, so add it if time allows (NTA / Glos Travel, checked 1 Dec); leaves 'at their best' as of 30 Nov (Walkerplus), expected to start falling around 6 Dec (Weathernews); reportedly at peak times you can't stop to take photos on the bridge, and tripods aren't allowed", transportInfo: "JR Nara Line Kyoto → Tofukuji, then walk", choiceNote: "Tsutenkyo 1,000 yen · Hojo garden +600 yen if time allows", transit: [
          {},
          { dir: "Toward 奈良 / Nara", board: "Platforms 8–10", tip: "Any train works, e.g. 08:02 / 08:13 (JR weekday timetable, checked 1 Dec); the うれしート car needs a seat ticket" },
          { from: "Tofukuji station" }
        ] },
        { id: "pa-d2-1", time: "09:45–11:30 · incl. travel", name: "Kiyomizu-dera", desc: "Keihan from Tofukuji to Kiyomizu-Gojo, then walk up the Gojozaka slope, reaching the temple around 10:20 and staying until 11:30; busy by mid-morning; opens 06:00, admission 500 yen; leaves at their best since 24 Nov, expected to start falling around 5 Dec (Weathernews); if your legs are tired, take a taxi up the hill from Kiyomizu-Gojo; no evening illumination during the trip", transportInfo: "Keihan Main Line, then walk uphill; taxi extra if you choose it", transit: [
          {},
          { dir: "Toward 出町柳 / Demachiyanagi", tip: "A 普通 Local stops at every station" },
          { to: "Kiyomizu-dera (walk up the Gojozaka slope)" }
        ] },
        { id: "pa-d2-9", desc: "Asahido's main shop is open 09:30–18:00; a short stop, then walk Sannenzaka / Ninenzaka toward Yasaka Shrine to reach lunch around 12:00", transportInfo: "Walk down from Kiyomizu, then on toward Yasaka Shrine", cost: "Shopping as spent", transit: [
          { tip: "Downhill walk" }
        ] },
        { id: "pa-d2-3", name: "Lunch at Wabiya Korekido (stone-pot oyakodon)", desc: "Book the 12:00 plan on Ikyu, as the noon queue is long; stone-pot oyakodon (石焼親子丼) on Hanamikoji near Yasaka Shrine: crack a raw egg in at the table and finish it as dashi chazuke, about 2,300–2,900 yen; replaces Hisago, which has closed for good (Tabelog, checked 30 Nov); lunch 11:30–14:30, closed Sundays (restaurant website, checked 30 Nov), tel 075-532-3355, lunch can't be booked by phone; without a booking, if the queue is over 30 minutes, switch to Gion Yorozuya (祇をん 萬屋) green onion udon, opens around 12:00, irregular closing days, tel 075-551-3409; the map pin is approximate", transportInfo: "Walk from Ninenzaka past Yasaka Shrine to Hanamikoji", cost: "Approx. 2,300–2,900 JPY", transit: [
          { to: "Wabiya Korekido (Hanamikoji)" }
        ] },
        { id: "pa-d2-0", time: "13:00–14:30 · optional", name: "Fushimi Inari Taisha (Senbon Torii → Okusha)", desc: "Decide after lunch: if you're up to it, take Keihan from Gion-Shijo to Fushimi-Inari, reaching the gate around 13:20; walk Senbon Torii → Okusha, then further up as energy allows, turning back at 14:00; if not, skip it and take City Bus 206 from Higashiyama Yasui back to the hotel; the afternoon crowd is thickest at the start of Senbon Torii and thins out past Okusha; free entry 24 hours; in light rain the stone steps are slippery, so only walk Senbon Torii to Okusha", transportInfo: "Keihan Gion-Shijo → Fushimi-Inari, then walk", choiceNote: "Optional · turn back at 14:00 · go back to the hotel if tired", transit: [
          { from: "Wabiya Korekido" },
          { dir: "Toward 淀屋橋 / Yodoyabashi", board: "Platform toward 淀屋橋", tip: "普通 Local / 準急 Semi-Express / 急行 Express all stop; 特急 / 快速急行 / 区間急行 don't stop at Fushimi-Inari (Keihan website, checked 1 Dec)" },
          { to: "Fushimi Inari gate" }
        ] },
        { id: "pa-d2-5", name: "Back to the hotel for a nap", desc: "From Inari, take JR from the station by the shrine gate, 5 minutes to Kyoto, reaching the hotel around 14:45 and resting before the evening; if you skip Inari, take City Bus 206 from Higashiyama Yasui to Kyoto Station, 20–25 minutes, reaching the hotel around 13:30; leave the hotel by 16:00", transportInfo: "JR Nara Line from Inari to Kyoto (or City Bus 206 if you skip Inari)", transit: [
          { from: "Fushimi Inari gate" },
          { dir: "Toward 京都 / Kyoto", tip: "Every 7–12 minutes, e.g. 14:08 / 14:20 / 14:27 / 14:38 (JR weekday timetable, checked 1 Dec); both 普通 Local and みやこ路快速 Miyakoji Rapid work, but the うれしート car needs a seat ticket" },
          {}
        ] },
        { id: "pa-d2-6", name: "Suirokaku / Nanzenji (outside) on the way to Eikando", desc: "Walk past the brick Suirokaku aqueduct and the outside of the Sanmon gate around sunset, about 16:45; no need to enter the paid buildings; if late, walk straight to Eikando", transportInfo: "Subway Kyoto → Karasuma Oike, change to the Tozai Line → Keage, then walk", transit: [
          {},
          { dir: "Toward 国際会館 / Kokusaikaikan" },
          { dir: "Toward 六地蔵 / Rokujizo or 浜大津", tip: "Change inside the station, no need to tap out" },
          { from: "Keage Exit 1", to: "Suirokaku (through the Nejiri-manpo tunnel)" }
        ] },
        { id: "pa-d2-7", name: "Eikando at night", desc: "Queue before it opens at 17:30; night entry 17:30–20:30, closes 21:00, admission 1,000 yen, a separate ticket from daytime", transportInfo: "10–15 minute walk from Nanzenji", transit: [
          {}
        ] },
        { id: "pa-d2-8", time: "approx. 19:00–21:45", name: "Travel and dinner around Pontocho / Kawaramachi", desc: "Walk to Keage, take the Subway Tozai Line → Sanjo Keihan, then have tonkatsu at Katsukura Sanjo (かつくら 三条本店) near Kawaramachi Sanjo, 2,500–4,000 yen, open 11:00–21:00, last order 20:30, so be inside before 20:30; if tired or late, eat at the Katsukura Kyoto Station branch (Porta / Isetan) instead; on the way back take the Subway from Kyoto Shiyakusho-mae, change at Karasuma Oike to Kyoto — Night 2", transportInfo: "Walk to Keage → Subway Tozai → Sanjo Keihan; back: Kyoto Shiyakusho-mae → change at Karasuma Oike → Kyoto", cost: "Dinner approx. 2,500–4,000 JPY", choiceNote: "Katsukura Sanjo (be inside before 20:30) · Katsukura Kyoto Station branch if tired", transit: [
          {},
          { dir: "Toward 太秦天神川 / Uzumasa Tenjingawa" },
          {},
          { from: "Restaurant" },
          { dir: "Toward 太秦天神川 / Uzumasa Tenjingawa" },
          { dir: "Toward 竹田 / Takeda", tip: "Change inside the station, no need to tap out" },
          {}
        ] }
      ]
    },
    {
      dayNum: 3,
      critical: "Queue for Taisho HANANA around 10:30 to make the first 11:00 seating · leave Kinkakuji by 15:30",
      risk: "The Taisho HANANA queue is often about 1 hour; switch restaurants if the wait is over about 60 minutes; if you leave Kinkakuji after 15:30, skip Shimogamo",
      date: "3 Dec 2026 (Thu)",
      title: "Bamboo Grove → Tenryuji → Taisho HANANA → Togetsukyo → Randen → Kinkakuji → short Shimogamo",
      checkpoints: [
        { id: "pa-d3-1", desc: "Take the 07:44 JR Sagano Line train, reaching Saga-Arashiyama around 08:00, then walk the bamboo grove. Enter Tenryuji's garden by the north gate on the bamboo side and leave by the main gate; admission 500 yen, opens 08:30; leave the temple by 10:20 to queue at HANANA. Togetsukyo Bridge comes after lunch; in December the garden keeps normal hours, 08:30–17:00 (the 07:30 early opening ended on 30 Nov); Tenryuji's leaves were at their best on 24 Nov and are expected to start falling around 2 Dec, so this is the tail end (Weathernews)", transportInfo: "JR Sagano Line, 普通 Local", cost: "Tenryuji Garden 500 JPY", choiceNote: "Leave Tenryuji by 10:20", transit: [
          {},
          { dir: "Toward 亀岡・園部 / Kameoka, Sonobe", board: "Platforms 31–33 (west side, allow walking time)", tip: "Weekday 普通 Local trains leave at 07:34 / 07:44 / 07:55 (JR timetable, checked 1 Dec); don't board the 07:32 特急 Limited Express, which is all reserved seats" },
          {}
        ] },
        { id: "pa-d3-2", name: "Lunch at Taisho HANANA (sea bream rice)", desc: "Queue around 10:30 to get the first seating when it opens at 11:00. The sea bream set 鯛茶漬け御膳 is about 2,900–3,000 yen: eat the sashimi with sesame sauce, then pour tea over it as chazuke, rice refills available; open 11:00–16:30, last order 15:30, or until sold out, irregular closing days (restaurant website, checked 1 Dec); prices were revised from 1 Oct 2026 and the new price hasn't been checked, so the set may cost more; the queue is often about 1 hour (from reviews, checked 25 Nov); call to check it's open, 075-862-8771; if you miss the first seating and the wait is over about 60 minutes, switch to a place with a short queue on the main street; the map pin is approximate", transportInfo: "Walk from Tenryuji's main gate", cost: "Sea bream set approx. 2,900–3,000 JPY/person", choiceNote: "Queue around 10:30 · switch if the wait is over 60 min", transit: [
          { from: "Tenryuji main gate" }
        ] },
        { id: "pa-d3-7", name: "Togetsukyo Bridge + dessert if you like", desc: "Walk south to Togetsukyo Bridge by the river, then stop at % ARABICA Kyoto Arashiyama next to the bridge for a latte to go, drinks about 400–800 yen, open about 08:00/09:00–18:00 (sources disagree, checked 25 Nov); the queue can be long in leaf season, skip it if over about 20 minutes. Or Bread, Espresso & Arashiyama Garden (パンとエスプレッソと嵐山庭園) near Randen Arashiyama Station for bread or a drink to go, open 08:00–18:00, the matcha French toast only starts at 14:00, after you leave; reach Randen Arashiyama Station by 12:55", transportInfo: "Walk within Arashiyama", cost: "Dessert as spent", choiceNote: "Dessert is optional · skip ARABICA if the queue is over 20 min", optionalActivities: ["% ARABICA Kyoto Arashiyama · latte to go by the bridge", "Bread, Espresso & Arashiyama Garden · takeaway, near Randen Arashiyama"], transit: [
          {}
        ] },
        { id: "pa-d3-3", name: "Randen to Kitano-Hakubaicho", desc: "Take the Randen from Arashiyama, change at Katabiranotsuji for Kitano-Hakubaicho, then public transport to the Golden Pavilion; check the actual lines and times. If you leave Arashiyama after 13:15, take a taxi to Kinkakuji, about 20–30 minutes, 3,000–3,500 yen per car (estimate, from the reserve), hailed on the main road or in front of the Randen station", transportInfo: "Randen + public transport; fares as charged", transit: [
          {},
          { dir: "Toward 四条大宮 / Shijo-Omiya" },
          { dir: "Toward 北野白梅町 / Kitano-Hakubaicho", tip: "Small tram, pay when you get off, IC cards accepted" }
        ] },
        { id: "pa-d3-4", desc: "See the Golden Pavilion, admission 500 yen, then the bus to Shimogamo; if you leave after 15:30, skip the shrine and go back to Kyoto Station", transportInfo: "Public transport from Randen; check the actual line and fare", transit: [
          { line: "City Bus 204 or 205", dir: "The stop on the side heading to 金閣寺 (Kinkakuji)", tip: "Or walk, about 20 minutes" },
          {}
        ] },
        { id: "pa-d3-6", time: "15:15–16:00 travel / 16:00–16:40 shrine", name: "Shimogamo Shrine / Tadasu no Mori (short visit)", desc: "Follows the Golden Pavilion because it's in the same northern area. A short look at the shrine and forest; free to worship 06:30–17:00, special viewing paid separately; skip it entirely if you leave Kinkakuji after 15:30; the forest is usually at its best early to mid December", transportInfo: "City Bus 205 from Kinkakuji-michi → Shimogamo-jinja-mae, every 7–8 minutes; ride time is an estimate", cost: "Worship 0 JPY; special viewing paid separately", choiceNote: "An add-on you can skip · the shrine closes at 17:00", transit: [
          {},
          { dir: "Toward 北大路バスターミナル 四条河原町 / Kitaoji BT, Shijo Kawaramachi", tip: "Every 7–8 minutes on weekdays, e.g. 15:16 / 15:23 / 15:31 (Kyoto City Bus timetable, checked 1 Dec); the bus stops at Kitaoji Bus Terminal on the way, stay on and watch the screen" },
          {}
        ] },
        { id: "pa-d3-5", name: "Chojiro Sushi at Kyoto Station", desc: "Quality conveyor-belt sushi in the Avanti mall on the Hachijo side; allow time to cross the station, then back to rest — Night 3. If the queue is long, switch to Kanazawa Maimon Sushi or another restaurant in Porta", transportInfo: "From Shimogamo walk to Demachiyanagi → Keihan to Tofukuji → JR Nara Line to Kyoto (Keihan doesn't reach Kyoto Station); or bus 4 / 205; check the actual route", cost: "Meals as spent", transit: [
          { from: "Shimogamo Shrine (south through Tadasu no Mori)" },
          { dir: "Toward 淀屋橋 / Yodoyabashi" },
          { dir: "Toward 京都 / Kyoto", tip: "Alternative: City Bus 4 or 205 from Shimogamo-jinja-mae to Kyoto Station, 35–45 minutes; the 205 toward 四条河原町・京都駅 runs every 7–8 minutes (checked 1 Dec)" },
          { from: "JR Kyoto (cross to the Hachijo side)" }
        ] }
      ]
    },
    {
      dayNum: 4,
      critical: "Take the JR Nara → Uji train by 12:45 · CHAZUNA check-in at 14:30 (booked)",
      risk: "Nara is mainly the morning; if late, cut Nigatsudo / Kasuga Taisha first and keep the train to Uji; leave Byodoin by 14:20",
      date: "4 Dec 2026 (Fri)",
      title: "Nara: Todaiji + Kasuga + deer → Uji: Byodoin + CHAZUNA → Kyoto",
      checkpoints: [
        { id: "pa-d4-1", desc: "Leave the hotel at 07:15 and take the Kintetsu Kyoto Line to Kintetsu Nara, right by Nara Park, so you can walk to Todaiji without a bus; the alternative is JR Miyakoji Rapid to JR Nara, then a bus", transportInfo: "Kintetsu Kyoto Line; check times and fares with the operator", transit: [
          { to: "Kintetsu Kyoto (Hachijo side)", tip: "Walk through Kyoto Station's concourse to the south side" },
          { dir: "Toward 近鉄奈良 / Kintetsu-Nara", tip: "Take an Express 急行 direct to 近鉄奈良, or change at Yamato-Saidaiji; a Limited Express 特急 needs an extra ticket" }
        ] },
        { id: "pa-d4-2", desc: "Visit the hall in the morning before the crowds, admission 800 yen, cash accepted; in winter the hall is open 08:00–17:00, the museum takes visitors until 16:30 on separate hours; buy deer crackers (shika senbei) on the way in, as the deer are hungry and approach people in the morning", transportInfo: "Walk from Kintetsu Nara through Nara Park", cost: "800 JPY (bring cash)", transit: [
          { tip: "Follow Noborioji-dori, then turn onto the road in front of Nandaimon" }
        ] },
        { id: "pa-d4-3", desc: "Walk up to Nigatsudo behind Todaiji for a view of the city, then take the forest path toward Kasuga Taisha's stone lanterns; the general grounds are free and paid areas are optional, check prices and hours on site; this is the first thing to drop when running late", transportInfo: "Walk within Nara Park", cost: "General grounds 0 JPY; paid areas as charged", choiceNote: "First to drop when running late", transit: [
          { tip: "Uphill path and steps" },
          {}
        ] },
        { id: "pa-d4-4", name: "Nara Park (deer area)", desc: "Stroll the Tobihino meadow, then walk back toward the station. Watch food and anything in your hands near the deer; when you're out of crackers, show your open palms; the map pin marks the park area roughly, not a single entrance", transportInfo: "Walk within Nara Park toward Sanjo-dori", cost: "Deer crackers as spent", transit: [
          {}
        ] },
        { id: "pa-d4-5", time: "11:45–12:30 · lunch / 12:30–13:20 · Nara → Uji", name: "Lunch in Nara, then the train to JR Uji", desc: "Eat somewhere with a short queue along Sanjo-dori on the way to JR Nara, 1,500–2,500 yen; take the train from JR Nara by 12:45 to have time at Byodoin before the tea session; if queues are long, buy food to eat in Uji; the map pin is approximate", transportInfo: "Walk Sanjo-dori to JR Nara, then the JR Nara Line to JR Uji", cost: "Food approx. 1,500–2,500 JPY", transit: [
          { to: "Restaurants along Sanjo-dori" },
          {},
          { dir: "Toward 京都 / Kyoto", tip: "Miyakoji Rapid みやこ路快速 is fastest and stops at Uji; get off at JR Uji, not Keihan Uji" }
        ] },
        { id: "pa-d4-6", desc: "Visit before the tea session. Garden and Hoshokan museum ticket 700 yen; garden open 08:45–17:30, last entry 17:15, museum 09:00–17:00, last entry 16:45 (checked 25 Nov); inside Phoenix Hall is an extra 300 yen, timed tickets sold in the garden every 20 minutes, 35 people per entry. Pick 13:50 or any entry that finishes before 14:20 so you can walk to CHAZUNA by 14:30; entries can sell out, and a missed entry can't be changed or refunded", transportInfo: "Walk from JR Uji", cost: "700 JPY; Phoenix Hall extra 300 JPY (optional)", optionalActivities: ["Inside Phoenix Hall · 13:50 entry, extra 300 yen"], warning: "Leave Byodoin by 14:20 to reach CHAZUNA registration at 14:30", transit: [
          { from: "JR Uji south exit" }
        ] },
        { id: "pa-d4-7", time: "14:30 check-in · 14:45–approx. 16:15", name: "CHAZUNA matcha grinding, 14:45 session (booked)", desc: "Booked for 2, 14:45 session, English, 5,600 yen paid (2,800 × 2) including the tea museum ticket; be at the registration point at the front entrance by 14:30 as the ticket says and show the QR in the PDF ticket; meeting point 京都府宇治市莵道丸山203-1; refund if cancelled at least 1 day before, none within 24 hours or for no-shows; session about 60 minutes + tea museum about 30 minutes (not yet confirmed by the venue); call 0774-24-2700 (09:00–17:00) if you'll be late", transportInfo: "Walk from Byodoin", cost: "2,800 JPY/adult, paid", bookingLinks: [{ label: "CHAZUNA website" }], choiceNote: "Booked · 14:45 session · check in 14:30", warning: "Be at registration by 14:30 · no refund if cancelled within 24 hours or for no-shows", transit: [
          {}
        ] },
        { id: "pa-d4-8", name: "Uji Omotesando, back to Kyoto and dinner at Ichiba Koji", desc: "Walk along the Uji River and Uji Omotesando around sunset, about 16:45, buy tea if you like, then JR Uji → Kyoto, about 20–30 minutes. Have Kyoto duck and obanzai (Kyoto home-style dishes) at Ichiba Koji (京鴨一羽買いと京のおばんざい 市場小路) on 9F of JR Kyoto Isetan, dinner 17:00–23:00, last order 22:00 — Night 4; if full or tired, go to Kyoto Ramen Koji on 10F of the same building (open until 22:00), or ramen at Honke Daiichi-Asahi / Shinpuku Saikan in Takabashi on the way back to the hotel. Tea to take home: Nakamura Tokichi Kyoto Station store (中村藤吉 京都駅店), tea counter 銘茶売場 on 3F in the Eat Paradise area of JR Kyoto Isetan, in front of the JR west ticket gate (JR西口改札前); tea counter 11:00–21:00, café 11:00–22:00, closed on Isetan's closing days (checked 21 Nov). It's in the same building as dinner, so buy tea before going up to eat, or come down before 21:00 after; if you miss it, Day 6 at the station is the backup", transportInfo: "JR Nara Line back to Kyoto; check fares for the actual route", cost: "Meals as spent", optionalActivities: ["Tea from Nakamura Tokichi Kyoto Station · counter open until 21:00"], bookingLinks: [{ label: "Nakamura Tokichi Kyoto Station store" }], transit: [
          {},
          {},
          { dir: "Toward 京都 / Kyoto", tip: "Miyakoji Rapid みやこ路快速 is fastest" },
          { to: "JR Kyoto Isetan 9F (Ichiba Koji)" }
        ] }
      ]
    },
    {
      dayNum: 5,
      critical: "Kuromon in the morning · Kaiyukan aiming for 14:00 · leave Dotonbori by 19:45",
      risk: "Buy the Kaiyukan ticket for a set date and time as available; if late, cut the castle park walk first; have a snack before Kaiyukan because breakfast and dinner are far apart",
      date: "5 Dec 2026 (Sat)",
      checkpoints: [
        { id: "pa-d5-1", name: "Travel Kyoto → Kuromon", desc: "JR Special Rapid Kyoto → Osaka, walk to Metro Umeda and take the Midosuji Line to Namba, then walk to Kuromon Market, about 10 minutes; 60–70 minutes in total, no need to change for Nippombashi. Times are a travel frame, not a booked train", transportInfo: "JR Special Rapid + Metro Midosuji; check the actual trains", transit: [
          {},
          { dir: "Toward 大阪・姫路 / Osaka" },
          { tip: "Follow the red Midosuji Line signs" },
          { dir: "Toward なかもず / Nakamozu" },
          { from: "Namba (east side)" }
        ] },
        { id: "pa-d5-8", name: "Kuromon Market — brunch", desc: "In the morning the stalls are fully stocked and queues are shorter than at noon. Have sashimi, kaisendon or wagyu skewers at a place with seating as your main midday meal; Kuromon Sanpei (黒門三平) is listed by a travel site as open 09:00–18:30, eat-in until 18:00, closing when sold out (checked 19 Nov); many stalls open 09:00–10:00, so if the one you want isn't open yet, walk the market first and come back; many are cash only, so bring cash", transportInfo: "Walk from Namba", cost: "Meals as spent, within the food budget", choiceNote: "Shop not open yet → walk the market first · bring cash" },
        { id: "pa-d5-2", time: "10:45–11:10 travel / 11:10–12:45 castle", name: "Osaka Castle Park / castle views", desc: "From Nippombashi take the Sakaisuji Line, change to the Chuo Line at Sakaisuji-Hommachi for Morinomiya, and enter the park from the Morinomiya side; focus on the free gardens, moats and the castle exterior, bright in the late-morning sun for photos, then walk back out via Morinomiya; if you go into Tenshukaku, 1,200 yen, open 09:00–18:00, last entry 17:30 (checked 30 Nov), do it instead of a long park walk", transportInfo: "Sakaisuji Line → Chuo Line to Morinomiya; leave via Morinomiya", cost: "Park free; Tenshukaku 1,200 JPY optional", optionalActivities: ["Go up Tenshukaku for 1,200 yen instead of a long park walk"], transit: [
          {},
          { dir: "Toward 天神橋筋六丁目 / Tenjimbashisuji 6-chome" },
          { dir: "Toward 長田 / Nagata", tip: "Change inside the station, follow the green signs" },
          {}
        ] },
        { id: "pa-d5-6", name: "Travel Osaka Castle → Tempozan", desc: "Walk back to Morinomiya, then the Chuo Line direct to Osakako; from Exit 1 it's about 5 minutes on foot to Tempozan / Kaiyukan", transit: [
          {},
          { dir: "Toward コスモスクエア / Cosmosquare" },
          { from: "Osakako Exit 1" }
        ] },
        { id: "pa-d5-7", name: "Snack and rest your legs at Tempozan", desc: "Have a proper snack, dessert or coffee at Tempozan Marketplace and use the restroom before Kaiyukan, because breakfast at Kuromon and dinner at Dotonbori are almost 7 hours apart", transportInfo: "Walk near Kaiyukan", cost: "Snack approx. 500–1,000 JPY", transit: [
          {}
        ] },
        { id: "pa-d5-3", desc: "Allow 2.5 hours. Pick the e-ticket for 5 Dec aiming for 14:00 as available; if 13:30 is open, take it and leave the castle around 12:15 so there's still time for a snack. Saturday afternoons are busy; prices vary by day, budget 3,500 yen and check price and availability before buying; tickets at the door may mean waiting for a slot", transportInfo: "About 5 minutes' walk from Tempozan / Osakako Exit 1", cost: "Budget 3,500 JPY; adjust to the actual price", choiceNote: "Aim for 14:00 (or 13:30) as available · check the 5 Dec price and hours before buying", warning: "No re-entry once you leave; eat and use the restroom before going in", transit: [
          {}
        ] },
        { id: "pa-d5-4", time: "16:30–17:15 travel / 17:15–19:15 Dotonbori", name: "Dotonbori / Glico Sign and dinner", desc: "Osakako → Chuo Line → Hommachi, change to the Midosuji Line for Namba, then walk into Dotonbori after dark when the signs are lit; walk the canal, photograph the signs, and eat takoyaki / okonomiyaki depending on queues, such as Wanaka or Mizuno, switching if the wait is over 30 minutes; leave Dotonbori by 19:45 to pack tonight", transportInfo: "Chuo Line → Hommachi → Midosuji Line → Namba, then walk", cost: "Food as chosen, within the food budget", choiceNote: "Leave Dotonbori by 19:45", transit: [
          {},
          { dir: "Toward 長田 / Nagata" },
          { dir: "Toward なかもず / Nakamozu", tip: "Change inside the station, follow the red signs" },
          {}
        ] },
        { id: "pa-d5-5", name: "Back to Kyoto", desc: "Walk to Namba → Metro Midosuji past Umeda to Shin-Osaka → JR Special Rapid to Kyoto; allow 60–90 minutes, reaching the hotel around 20:45, then shower and pack tonight so you can sleep in on Day 6; head back earlier if tired — Night 5", transportInfo: "Metro + JR; check actual times", transit: [
          {},
          { dir: "Toward 新大阪・千里中央 / Shin-Osaka" },
          { to: "JR Shin-Osaka central gate", tip: "Follow the JR signs upstairs" },
          { dir: "Toward 京都・米原 / Kyoto", tip: "Rapid / Local trains also reach Kyoto but are slower; don't board the Shinkansen" },
          {}
        ] }
      ]
    },
    {
      dayNum: 6,
      short: "Fly home",
      critical: "Check out before 10:00 · leave Nishiki by 11:00 · leave Isetan by 12:00 · reach T2 by 16:00",
      risk: "If tired or raining hard, skip the market and go to Isetan from 10:00; pick up bags and enter the station 12:00–13:00",
      date: "6 Dec 2026 (Sun)",
      title: "Sleep in, check out → Nishiki → Isetan souvenirs → Haruka → KIX T2",
      checkpoints: [
        { id: "pa-d6-1", name: "Breakfast, pack, check out and store bags", desc: "Sleep in, have breakfast and check out before 10:00 as the hotel requires; store your bags and confirm the pickup time; finish packing the night before; you can ask about late check-out at check-in; if raining hard or trains have problems, cut Nishiki and stay around the station", transportInfo: "At the hotel", cost: "0 JPY (confirm luggage storage policy)", warning: "Check out by 10:00" },
        { id: "pa-d6-3", time: "10:00–11:00 · incl. travel", name: "Nishiki Market (short visit)", desc: "Subway Kyoto → Shijo, then walk, reaching the market around 10:15; taste and snack 10:15–11:00, stalls open at different times, eat in each stall's area, don't wait in long queues; leave the market by 11:00 and head to Isetan at the station; if tired, skip the market and rest around the station; Ippodo is only an alternative to the market (see Alternatives on the Trip info page)", transportInfo: "Subway Kyoto → Shijo, then walk", cost: "Food as spent; transport within the budget", optionalActivities: ["Ippodo instead of Nishiki, not both"], choiceNote: "Leave the market by 11:00; if tired or raining hard, skip the market", transit: [
          {},
          { dir: "Toward 国際会館 / Kokusaikaikan" },
          {}
        ] },
        { id: "pa-d6-7", name: "Souvenirs at JR Kyoto Isetan", desc: "Shop before picking up bags while your hands are free: cosmetics on 2F, sweets on B1, Nakamura Tokichi tea on 3F; the 2F cosmetics floor lists SHISEIDO and Clé de Peau Beauté among its brands (checked 30 Nov from the store's brand list; counter locations unknown, follow the signs or ask staff). Sweets: B1 has a Japanese sweets area, 京銘菓, with Kyoto souvenirs; Malebranche (Cha no Ka cookies) has a counter in the store and another at Kintetsu Meitengai Miyakomichi on the Hachijo side near the hotel; yatsuhashi (Otabe / Shogoin) and Kyo Baum not yet confirmed in the store, but souvenir shops in the station sell them widely; Nakamura Tokichi tea counter 銘茶売場 on 3F in the Eat Paradise area by the JR west ticket gate opens 11:00 (checked 21 Nov); store open 10:00–20:00 (checked 30 Nov); Hada Labo / Biore / Canmake aren't sold here, buy them at Matsumoto Kiyoshi Kyoto Station Hachijo-guchi, 1F Asty Kyoto on the Hachijo side near the hotel, open daily 09:00–22:30 (checked 30 Nov), a stop you can make 09:00–09:45 before check-out; bring your passport for tax-free; in heavy rain with Nishiki skipped, come here from 10:00", transportInfo: "Subway Shijo → Kyoto, then walk through the station to the west side", cost: "Souvenirs as spent", choiceNote: "Leave the store by 12:00 · buy tea here if you didn't on Day 4", transit: [
          {},
          { dir: "Toward 竹田 / Takeda" },
          { to: "JR Kyoto Isetan (west side of the station)" }
        ] },
        { id: "pa-d6-4", name: "Pick up bags and get ready for Haruka", desc: "Pick up your bags and enter the station, no new activities; choose/book a Haruka around 13:30–14:00 to reach KIX station around 15:00–15:30", transportInfo: "JR Haruka; book the return and check the ticket type", cost: "Haruka 2,700 JPY, in the budget", warning: "Haruka WEST QR: tap Use ticket at least 3 minutes before your booked train leaves, or the seat is cancelled automatically", transit: [
          { to: "APA Hotel, then back to the station with bags" }
        ] },
        { id: "pa-d6-5", name: "Aeroplaza 1F → free shuttle → KIX T2 International", desc: "Aim to reach T2 by 16:00, allowing about 30 minutes to walk and wait for the shuttle; confirm tax-free goods before checking the bag that holds them, then check in as the counters open", transportInfo: "Aeroplaza 1F → free shuttle to T2", cost: "0 JPY (free shuttle)", transit: [
          { to: "JR Kyoto platform 30", tip: "Platform 30 is at the far west end; allow walking time with bags" },
          { dir: "Toward 関西空港 / Kansai Airport", board: "Platform 30" },
          { to: "Aeroplaza 1F" },
          { line: "Free Shuttle Bus (free)", dir: "Toward Terminal 2" }
        ] },
        { id: "pa-d6-6", name: "KIX T2 International and Peach MM091", desc: "Tax-free: pay including tax first, and confirm export before checking the bag that holds the goods, using a kiosk or VJW in the designated Wi-Fi area before security; if selected for inspection, take the goods to customs; the shop refunds by the method you registered; Peach check-in is 150–50 minutes before departure (16:45–18:25 for 19:15), finish before it closes; dinner after security: 日本のごちそう on 1F, International side, open until 22:25", transportInfo: "Peach MM091 departs 19:15; check details on the travel day" }
      ]
    }
  ]
};
