(() => {
  'use strict';
  const trip = window.WINTER_TRIP;
  const extras = window.WINTER_EXTRAS;
  const view = document.querySelector('#view');
  const languageKey = 'winter-passage-language';
  let language = stored(languageKey,'th') === 'en' ? 'en' : 'th';
  const tr = (th,en) => language === 'en' ? en : th;
  const locale = () => tr('th-TH-u-ca-gregory','en-GB');
  const source = 'https://docs.google.com/spreadsheets/d/1RAgqwfH_riNw7oGzKB1IEK9vBWicQqLr8hypPB2cAbc/edit';
  const pictures = {
    ski: ['Shymbulak', 'ภูเขาหิมะที่ชิมบูลัก', 'shymbulak.jpg', 'Shymbulak,_Almaty_(P1180204).jpg', 'Matti Blume', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
    canyon: ['Charyn Canyon', 'ผาหินที่ Valley of Castles ใน Charyn Canyon', 'charyn.jpg', 'Valley_of_the_Castles.jpg', 'Dmitry Savelyev', 'Public domain', ''],
    lake: ['Kaindy Lake', 'ต้นสนที่โผล่ขึ้นจากทะเลสาบ Kaindy', 'kaindy.jpg', 'Kaindy_lake_south-east_Kazakhstan.jpg', 'Jonas Satkauskas', 'Attribution', ''],
    issyk: ['Issyk-Kul', 'ชายฝั่งทางใต้ของทะเลสาบ Issyk-Kul', 'issyk-kul.jpg', 'Issyk-Kul,_Kyrgyzstan_(43713946455).jpg', 'Ninara', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/']
  };
  const locations = {
    almaty: ['Almaty', 43.2389, 76.8897, 'Asia/Almaty'], bal: ['Big Almaty Lake', 43.05, 76.99, 'Asia/Almaty'],
    ski: ['Shymbulak', 43.1285, 77.0822, 'Asia/Almaty'], canyon: ['Charyn Canyon', 43.354, 79.076, 'Asia/Almaty'],
    lake: ['Kaindy Lake', 42.9875, 78.4639, 'Asia/Almaty'], karakol: ['Karakol', 42.49, 78.39, 'Asia/Bishkek'],
    arashan: ['Altyn-Arashan', 42.38, 78.61, 'Asia/Bishkek'], jeti: ['Jeti-Oguz', 42.33, 78.24, 'Asia/Bishkek'],
    ton: ['Ton · Issyk-Kul', 42.16, 77.02, 'Asia/Bishkek'], bishkek: ['Bishkek', 42.8746, 74.5698, 'Asia/Bishkek'],
    ala: ['Ala-Archa', 42.56, 74.49, 'Asia/Bishkek'], doha: ['Doha', 25.27, 51.61, 'Asia/Qatar'],
    bangkok: ['Bangkok', 13.69, 100.75, 'Asia/Bangkok']
  };
  const dayMeta = [
    ['เดินทางถึง Almaty', 'almaty'], ['Big Almaty Lake และตัวเมือง', 'bal', null, 'almaty'],
    ['ขึ้นกระเช้าสู่ Shymbulak', 'ski', 'ski'], ['จาก Shymbulak สู่ Medeu', 'ski', 'ski'],
    ['Charyn Canyon และ Saty', 'canyon', 'canyon'], ['Kaindy และ Lower Kolsai', 'lake', 'lake'],
    ['ข้ามแดนไป Karakol', 'karakol'], ['บ่อน้ำร้อน Altyn-Arashan', 'arashan', null, 'karakol'],
    ['Jeti-Oguz และเมืองเก่า Karakol', 'jeti', null, 'karakol'], ['Skazka Canyon และ Issyk-Kul', 'ton', 'issyk'],
    ['Burana Tower สู่ Bishkek', 'bishkek'], ['เดินเล่นใน Ala-Archa', 'ala', null, 'bishkek'],
    ['Bishkek กลับ Almaty', 'almaty', null, 'bishkek'], ['ส่งท้ายปีที่ Almaty', 'almaty'],
    ['เที่ยวเมืองก่อนต่อรถไปสนามบิน', 'almaty'], ['ต่อเครื่องที่ Doha', 'doha'], ['กลับถึงกรุงเทพฯ', 'bangkok']
  ];
  const month = {Dec:'12', Jan:'01'};
  const dateKey = value => {
    const [,day,m,y] = value.match(/(\d{1,2}) (Dec|Jan) (\d{4})/);
    return `${y}-${month[m]}-${day.padStart(2,'0')}`;
  };
  const dateObject = date => new Date(`${date}T12:00:00Z`);
  const shortDate = date => new Intl.DateTimeFormat(locale(),{day:'numeric',month:'short',timeZone:'UTC'}).format(dateObject(date));
  const longDate = date => new Intl.DateTimeFormat(locale(),{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dateObject(date));
  const localDate = zone => new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:zone}).format(new Date());
  const grouped = new Map();
  for (const row of trip.days) {
    const date = dateKey(row[0]);
    if (!grouped.has(date)) grouped.set(date,[]);
    grouped.get(date).push(row);
  }
  const days = [...grouped].map(([date,slots],i) => ({date,slots,title:[dayMeta[i][0],extras.englishDays[i]],location:dayMeta[i][1],picture:dayMeta[i][2],also:dayMeta[i][3]}));
  const byDate = new Map(days.map(d => [d.date,d]));
  const pages = {
    home:['ภาพรวมทริป','Trip overview'], plan:['แพลนรายวัน','Daily plan'], stays:['ที่พัก','Stays'],
    transport:['การเดินทาง','Transport'], budget:['ค่าใช้จ่าย','Budget'], checklist:['ก่อนเดินทาง','Before departure'],
    credits:['ที่มาภาพและข้อมูล','Image and data credits']
  };
  const symbols = {home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',bed:'<path d="M3 18V6m18 12v-5a2 2 0 0 0-2-2H3m0 5h18M7 11V8h4v3"/>',car:'<path d="M4 16v3m16-3v3M3 9l2 2m16-2-2 2M3 16h18v-3l-2-2-2-5H7l-2 5-2 2zm4-2h1m8 0h1"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 8V6l15-3v3m3 5h-5v5h5m-3-2.5h.01"/>',check:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="m8 12 2.5 2.5L16 9"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3M3 10l4 1 1-4m8 10 1-4 4 1m-18 0 4-1 1 4m8-10 1 4 4-1"/>'};
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
  for (const node of document.querySelectorAll('[data-icon]')) node.outerHTML = icon(node.dataset.icon);
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mapLink = query => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const imageLink = key => `images/${pictures[key][2]}`;
  const photo = (key,loading='lazy') => `<img loading="${loading}" decoding="async" src="${imageLink(key)}" alt="${e(pictures[key][1])}">`;
  const link = (href,label,className='') => `<a class="${className}" href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
  const tile = (title,blurb,picture,date) => `<a class="place-card" href="#plan/${date}">${photo(picture)}<span class="place-caption"><b>${e(title)}</b><small>${e(blurb)}</small></span></a>`;
  const page = (title,intro,body) => `<article class="page"><h1>${title}</h1><p class="intro">${intro}</p>${body}</article>`;
  const chip = (value,label=value) => `<span class="chip ${/VERIFY|CHECK|ALLOWANCE|NOT BOOKED|CONDITIONAL/.test(value)?'open':/PAID|INCLUDED/.test(value)?'paid':''}">${e(label)}</span>`;
  const dateFocus = () => days.find(d => d.date >= localDate('Asia/Bangkok')) || days[0];

  const cacheKey = 'winter-passage-weather-v2';
  function stored(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function persist(key,value) {
    try { localStorage.setItem(key,JSON.stringify(value)); } catch { /* Desktop preview may disable storage. */ }
  }
  let wx = stored(cacheKey,null);
  let wxBusy = false;
  let wxError = false;
  const maxAge = 45 * 60 * 1000;
  const maxCurrentAge = 3 * 60 * 60 * 1000;
  const maxForecastAge = 24 * 60 * 60 * 1000;
  const finite = x => typeof x === 'number' && Number.isFinite(x);
  function weatherCondition(code,isNight=false) {
    if (code===0) return isNight?['night',tr('ฟ้าโปร่งยามค่ำ','Clear night')]:['clear',tr('ฟ้าโปร่ง','Clear skies')];
    if (code===1 || code===2) return ['cloudy',tr('มีเมฆบางส่วน','Partly cloudy')];
    if (code===3) return ['cloudy',tr('เมฆมาก','Overcast')];
    if (code===45 || code===48) return ['cloudy',tr('หมอก','Fog')];
    if ([51,53,55].includes(code)) return ['rain',tr('ฝนปรอย','Drizzle')];
    if ([56,57,66,67].includes(code)) return ['rain',tr('ฝนเยือกแข็ง','Freezing rain')];
    if ([61,63,65,80,81,82].includes(code)) return ['rain',tr('ฝนตก','Rain')];
    if ([71,73,75,77,85,86].includes(code)) return ['snow',tr('หิมะตก','Snow')];
    if ([95,96,99].includes(code)) return ['rain',tr('ฝนฟ้าคะนอง','Thunderstorms')];
    return ['unknown',''];
  }
  function dateWeather(place,date) {
    const today = localDate(locations[place][3]);
    if (date < today) return {temperature:'—',basis:tr('วันที่ผ่านไปแล้ว','Date has passed'),scene:'unknown',condition:''};

    const age = wx?.at ? Date.now()-wx.at : Infinity;
    const daily = wx?.byPlace?.[place]?.daily;
    const i = daily?.time?.indexOf(date) ?? -1;
    const low = daily?.temperature_2m_min?.[i];
    const high = daily?.temperature_2m_max?.[i];
    if (age < maxForecastAge && i >= 0 && finite(low) && finite(high)) {
      const [scene,condition] = weatherCondition(daily.weather_code?.[i]);
      return {temperature:`${Math.round(low)}° / ${Math.round(high)}°C`,basis:tr('พยากรณ์วันเดินทาง · ต่ำสุด / สูงสุด','Trip day forecast · Low / high'),scene,condition};
    }

    const horizon = new Date(`${today}T00:00:00Z`);
    horizon.setUTCDate(horizon.getUTCDate()+15);
    const outsideHorizon = date > horizon.toISOString().slice(0,10);
    const current = wx?.byPlace?.[place]?.current;
    const conditionTime = current?.time;
    if (age < maxCurrentAge && finite(current?.temperature_2m) && conditionTime?.slice(0,10)===today) {
      const [scene,condition] = weatherCondition(current.weather_code,current.is_day===0);
      const timing = age < maxAge ? tr('อากาศตอนนี้','Current weather') : tr('อากาศล่าสุด','Latest weather');
      return {temperature:`${Math.round(current.temperature_2m)}°C`,basis:`${timing} · ${conditionTime.slice(11,16)}${tr(' น.','')}`,scene,condition};
    }
    const basis = wxBusy ? tr('กำลังโหลดอากาศ','Loading weather') : outsideHorizon ? tr('ยังไม่ถึงช่วงพยากรณ์','Outside forecast range') : tr('ยังไม่มีข้อมูลอากาศ','Weather unavailable');
    return {temperature:'—',basis,scene:'unknown',condition:''};
  }
  function updateWeatherNodes() {
    for (const el of view.querySelectorAll('[data-wx]')) {
      const [date,place] = el.dataset.wx.split('|');
      const {temperature,basis,scene,condition} = dateWeather(place,date);
      if (el.classList.contains('weather-card')) {
        el.dataset.scene = scene;
        el.querySelector('.temp').textContent = temperature;
        el.querySelector('.wx-condition').textContent = condition;
        el.querySelector('.wx-basis').textContent = basis;
      } else {
        el.textContent = temperature==='—' ? basis : [temperature,condition,basis].filter(Boolean).join(' · ');
      }
    }
    const timestamp = document.querySelector('#wx-state');
    if (timestamp) timestamp.textContent = wxBusy?tr('กำลังอัปเดต…','Updating…'):wxError?tr('เชื่อมต่อไม่ได้','Connection unavailable')+(wx?tr(' · แสดงข้อมูลล่าสุดที่บันทึกไว้',' · Showing last saved report'):''):wx?.at?`${tr('อัปเดต','Updated')} ${new Intl.DateTimeFormat(locale(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'}).format(wx.at)} ${tr('(เวลาไทย)','(Thailand time)')}`:tr('รออัปเดต','Waiting for an update');
    const btn = document.querySelector('#refresh-weather');
    if (btn) btn.disabled = wxBusy;
  }
  async function weather(force=false) {
    if (wxBusy || (!force && wx?.at && Date.now()-wx.at < maxAge)) return;
    wxBusy = true;
    updateWeatherNodes();
    const entries = Object.entries(locations);
    const params = new URLSearchParams({latitude:entries.map(([,v])=>v[1]).join(','),longitude:entries.map(([,v])=>v[2]).join(','),current:'temperature_2m,weather_code,is_day',daily:'temperature_2m_max,temperature_2m_min,weather_code',timezone:'auto',forecast_days:'16'});
    try {
      const result = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`,{signal:AbortSignal.timeout(10000),referrerPolicy:'no-referrer'});
      if (!result.ok) throw new Error(`Weather status ${result.status}`);
      const json = await result.json();
      if (!Array.isArray(json) || json.length !== entries.length || json.some(v=>!Array.isArray(v.daily?.time))) throw new Error('Unexpected weather response');
      wx = {at:Date.now(),byPlace:Object.fromEntries(entries.map(([key],i)=>[key,json[i]]))};
      persist(cacheKey,wx);
      wxError = false;
    } catch { wxError = true; }
    finally { wxBusy = false; updateWeatherNodes(); }
  }
  function weatherCard(day) {
    return `<a class="weather-card" data-wx="${day.date}|${day.location}" href="#plan/${day.date}"><time datetime="${day.date}">${shortDate(day.date)}</time><b>${e(locations[day.location][0])}</b><span class="temp"></span><span class="wx-condition"></span><span class="wx-basis"></span></a>`;
  }
  function routeMap() {
    const almaty = [76.8897,43.2389];
    const saty = [78.40,43.07];
    const karakol = [78.39,42.49];
    const ton = [77.02,42.16];
    const bishkek = [74.5698,42.8746];
    const stops = [
      ['Almaty / Shymbulak','2026-12-18','2026-12-21',almaty,-17,25,'end'],
      ['Charyn / Saty','2026-12-22','2026-12-23',saty,-9,-18,'end'],
      ['Karakol','2026-12-24','2026-12-26',karakol,19,8,'start'],
      ['Issyk-Kul / Ton','2026-12-27','2026-12-27',ton,-6,28,'middle'],
      ['Bishkek','2026-12-28','2026-12-29',bishkek,-17,7,'end']
    ];
    const outbound = [almaty,[77.082,43.129],[77.66,43.30],[79.076,43.354],saty,[79.221,43.016],
      [79.21,42.76],[78.74,42.57],karakol,[78.03,42.35],[77.38,42.16],ton,[76.17,42.34],
      [75.65,42.60],[75.25,42.75],bishkek];
    const back = [bishkek,[74.71,43.02],[75.0,43.20],[75.94,43.40],[76.59,43.43],almaty];
    const project = ([lon,lat]) => [Math.round((lon-73.23)/7.10*810),Math.round((44.06-lat)/2.88*446)];
    const line = points => points.map(project).map(p=>p.join(',')).join(' ');
    return `<section class="section route-section" aria-labelledby="route-title">
      <div class="section-head"><div><h2 id="route-title">${tr('แผนที่เส้นทางทริป','Trip route map')}</h2><p>${tr('เลือกจุดบนแผนที่หรือรายชื่อด้านล่างเพื่อเปิดแพลนรายวัน','Select a stop on the map or in the list to open the daily plan.')}</p></div><a class="section-link" href="#transport">${tr('ดูวิธีเดินทาง','Transport details')} →</a></div>
      <figure class="route-map">
        <svg viewBox="0 0 810 446" role="group" aria-labelledby="route-title map-caption">
          <rect width="810" height="446" class="map-base"/>
          <g aria-hidden="true">
            ${extras.map.countries.map(([name,path])=>`<path class="map-land ${name.toLowerCase()}" d="${path}"/>`).join('')}
            ${extras.map.lakes.map(path=>`<path class="map-lake" d="${path}"/>`).join('')}
            <text x="269" y="59" class="map-region">${tr('คาซัคสถาน','KAZAKHSTAN')}</text>
            <text x="214" y="367" class="map-region">${tr('คีร์กีซสถาน','KYRGYZSTAN')}</text>
            <text x="721" y="404" class="map-region">${tr('จีน','CHINA')}</text>
            <polyline class="map-halo" points="${line(outbound)}"/>
            <polyline class="map-line" points="${line(outbound)}"/>
            <polyline class="map-halo" points="${line(back)}"/>
            <polyline class="map-return" points="${line(back)}"/>
          </g>
          ${stops.map(([title,start,,coords,dx,dy,anchor],i)=>{
            const [x,y] = project(coords);
            return `<a href="#plan/${start}" class="map-stop" aria-label="${e(title)}"><circle cx="${x}" cy="${y}" r="13"/><text class="map-number" x="${x}" y="${y}" dy=".35em">${i+1}</text><text class="map-label" x="${x+dx}" y="${y+dy}" text-anchor="${anchor}" aria-hidden="true">${e(title)}</text></a>`;
          }).join('')}
        </svg>
        <figcaption id="map-caption"><span><i aria-hidden="true"></i>${tr('เส้นทางหลัก','Main route')}</span><span><i class="dashed" aria-hidden="true"></i>${tr('กลับ Almaty ผ่าน Ak-Jol / Korday','Return to Almaty via Ak-Jol / Korday')}</span><small>${tr('เส้นทางโดยประมาณ','Approximate route')}</small></figcaption>
        <ol class="map-stops">${stops.map(([label,start,end],i)=>`<li><a href="#plan/${start}"><span class="stop-number">${i+1}</span><span><b>${e(label)}</b><small>${shortDate(start)}${start===end?'':` – ${shortDate(end)}`}</small></span></a></li>`).join('')}</ol>
        <div class="map-flights"><a href="#plan/2026-12-18">✈ Bangkok (DMK) → Almaty</a><a href="#plan/2027-01-02">✈ Almaty → Doha → Bangkok (BKK)</a></div>
      </figure>
    </section>`;
  }
  function home() {
    const start = Math.max(0,Math.min(days.length-5,days.indexOf(dateFocus())));
    const next = days.slice(start,start+5);
    const other = days.filter(d=>!next.includes(d));
    return `<section class="hero" aria-labelledby="hero-title">${photo('ski','eager')}<div class="hero-content"><div class="kicker">Winter in Central Asia</div><h1 id="hero-title">Winter<span>Passage.</span></h1><p>${tr('คาซัคสถานและคีร์กีซสถาน จากยอดเขา Shymbulak ผ่านทะเลสาบ Issyk-Kul กลับมาเคานต์ดาวน์ที่ Almaty','From the slopes of Shymbulak through Issyk-Kul in Kyrgyzstan, then back to Almaty for New Year’s Eve.')}</p><div class="hero-actions"><a class="button white" href="#plan/${dateFocus().date}">${icon('calendar')} ${tr('แพลนรายวัน','Daily plan')}</a><a class="button outline" href="#stays">${tr('ดูที่พัก','See stays')}</a></div></div><a class="hero-credit" href="#credits">Shymbulak · Matti Blume</a></section>
    ${routeMap()}
    <section class="section weather-section weather-block" aria-labelledby="weather-heading"><div class="section-head"><h2 class="weather-title" id="weather-heading">${icon('snow')} ${tr('อากาศตามเส้นทาง','Weather along the route')}</h2><button class="button soft" type="button" id="refresh-weather">${tr('รีเฟรช','Refresh')}</button></div><p class="weather-summary">${tr('พยากรณ์ได้ล่วงหน้าสูงสุด 16 วัน วันที่ไกลกว่านั้นแสดงอากาศปัจจุบันของจุดหมาย','Forecasts are available up to 16 days ahead. Later cards show current weather at the destination.')}</p><div class="weather-grid">${next.map(weatherCard).join('')}</div><details><summary>${tr('ดูอากาศวันอื่น ๆ','See weather for more dates')}</summary><div class="weather-grid">${other.map(weatherCard).join('')}</div></details><div class="weather-foot"><span id="wx-state" aria-live="polite"></span><span>${tr('เวลาในการ์ดเป็นเวลาท้องถิ่น','Weather cards use local time')} · <a href="#credits">${tr('ภาพประกอบ','Illustrations')}</a> · ${link('https://open-meteo.com/en/docs','Open-Meteo')}</span></div></section>
    <section class="section"><div class="section-head"><div><h2>${tr('จุดเที่ยวหลัก','Places to visit')}</h2><p>${tr('เลือกสถานที่เพื่อเปิดแพลนของวันนั้น','Select a place to open its daily plan.')}</p></div><a class="section-link" href="#plan">${tr('ดูทุกวัน','See all days')}</a></div><div class="gallery">${tile('Shymbulak',tr('20 ธ.ค. · กระเช้าและสกี','20 Dec · Cable car and skiing'),'ski','2026-12-20')}${tile('Charyn Canyon',tr('22 ธ.ค. · Valley of Castles','22 Dec · Valley of Castles'),'canyon','2026-12-22')}${tile('Kaindy Lake',tr('23 ธ.ค. · ทะเลสาบคู่ Saty','23 Dec · Lake near Saty'),'lake','2026-12-23')}${tile('Issyk-Kul',tr('27 ธ.ค. · ชายฝั่งใต้','27 Dec · South shore'),'issyk','2026-12-27')}</div></section>`;
  }
  const wxMeta = (day,place) => `<span>${e(locations[place][0])} · <b data-wx="${day.date}|${place}"></b></span>`;
  function plan(date) {
    const day = byDate.get(date) || dateFocus();
    const tabs = days.map(d=>`<button type="button" role="tab" aria-selected="${d===day}" data-date="${d.date}" id="tab-${d.date}" aria-controls="day-panel" tabindex="${d===day?0:-1}">${shortDate(d.date)}</button>`).join('');
    const sleep = day.slots.at(-1)[5];
    return page(tr(...pages.plan),tr('เวลาและจุดแวะเป็นแผนโดยประมาณตามเวลาท้องถิ่น','Approximate schedule and stops, in local time.'),`<div class="day-tabs" role="tablist" aria-label="${tr('วันเดินทาง','Travel dates')}">${tabs}</div>
    <div role="tabpanel" id="day-panel" aria-labelledby="tab-${day.date}" tabindex="0"><div class="day-summary">${day.picture?photo(day.picture):''}<p>${longDate(day.date)}</p><h2>${e(tr(...day.title))}</h2><div class="day-meta">${wxMeta(day,day.location)}${day.also?wxMeta(day,day.also):''}<span>${e(sleep)}</span></div></div>
    <ol class="timeline">${day.slots.map(([,time,place,activity,mode,,note,status,recommended])=>`<li><div class="slot">${e(time)}</div><div><h3>${e(place)}</h3><p>${e(activity)}</p><p class="info">${chip(status)}</p><details class="info"><summary>${tr('การเดินทางและสิ่งที่ต้องเช็ก','Transport and what to check')}</summary><p>${e(mode)}</p><p>${e(note)}</p><p>${e(recommended)}</p>${place.includes('→')?'':link(mapLink(place),tr('เปิดใน Google Maps','Open in Google Maps'),'source-link')}</details></div></li>`).join('')}</ol></div>`);
  }
  function stays() {
    return page(tr(...pages.stays),tr('14 คืน · 8 ที่พัก · เรียงตามวันเช็กอิน','14 nights · 8 stays · In check-in order'),`
      <div class="cards stay-grid">${extras.stays.map((stay,i)=>{
        const [start,end,nights,,,,,status] = trip.stays[i];
        return `<article class="hotel stay-card">
          <a class="stay-photo" href="${e(stay.listing)}" target="_blank" rel="noopener noreferrer" aria-label="${tr('เปิดรูปที่พัก','View photos for')} ${e(stay.name)}">
            <img src="${e(stay.photo)}" alt="${e(stay.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
            <span>${e(stay.provider)} ↗</span>
          </a>
          <div class="stay-content">
            <small>${e(tr(...stay.place))}</small>
            <h2>${e(stay.name)}</h2>
            <div class="stay-dates">${shortDate(dateKey(start))} – ${shortDate(dateKey(end))} · ${e(nights)} ${tr('คืน',nights==='1'?'night':'nights')}</div>
            ${chip(status,tr(...stay.status))}
            <details class="stay-summary"><summary>${tr('ดูสรุปการจอง','View booking summary')}</summary><p>${e(tr(...stay.summary))}</p></details>
            <div class="stay-links">${link('https://mail.google.com/mail/#all/'+stay.confirmation,tr('อีเมลยืนยันการจอง','Booking confirmation email'),'source-link')} · ${link(mapLink(stay.name+' '+stay.place[1]),tr('แผนที่','Map'),'source-link')}</div>
          </div>
        </article>`;
      }).join('')}</div>
      <p class="footnote">${tr('เพื่อนที่มีลิงก์ทริปเปิดสรุปการจองได้จากหน้านี้ อีเมลยืนยันต้องเปิดด้วยบัญชีที่ได้รับอีเมล','Anyone with the trip link can read the booking summaries here. Original confirmations require access to the email account that received them.')}</p>`);
  }
  function table(headers,rows,classes=[]) {
    return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((value,i)=>`<td class="${classes[i]||''}">${e(value||'–')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function transport() {
    return page(tr(...pages.transport),tr('จากกรุงเทพฯ ถึง Almaty วนผ่านคีร์กีซสถาน แล้วกลับกรุงเทพฯ · เวลาท้องถิ่น','From Bangkok to Almaty, through Kyrgyzstan and back to Bangkok · Local times'),`
      <ol class="transport-timeline">${extras.legs.map(([date,stops,mode,note])=>`<li>
        <time datetime="${date}">${shortDate(date)}</time>
        <article class="transport-card"><h2>${stops.map(e).join(' <span class="leg-arrow" aria-hidden="true">→</span> ')}</h2>
          <span class="chip">${e(tr(...mode))}</span><p>${e(tr(...note))}</p>
          <a class="section-link" href="#plan/${date}">${tr('ดูแพลนวันนี้','Open daily plan')} →</a></article></li>`).join('')}</ol>
      <details class="section-details"><summary>${tr('ราคา เงื่อนไข และจุดนัดจ่าย','Prices, conditions and payments')}</summary>
        ${table(tr(['วัน','การเดินทาง','ราคา','สถานะ','เส้นทาง','การชำระ','เงื่อนไข'],['Date','Mode','Price','Status','Route','Payment','Conditions']),trip.transport)}
        ${table(tr(['วัน','ที่นัด','ราคา','สถานะ','การชำระ','หมายเหตุ'],['Date','Meeting point','Price','Status','Payment','Notes']),trip.payments)}
      </details>`);
  }
  const categoryLabels={Flights:'เที่ยวบิน',Stay:'ที่พัก',Insurance:'ประกัน', 'Trip admin':'ค่าดำเนินการ',Transport:'เดินทาง',Activities:'กิจกรรม',Food:'อาหาร',Other:'อื่น ๆ',Transit:'ต่อเครื่อง'};
  const categoryOptions = ['ทั้งหมด',...new Set(trip.budget.map(r=>r[1]))];
  const budgetRows = (category,status) => trip.budget.filter(r=>(category==='ทั้งหมด'||r[1]===category)&&(status==='ทั้งหมด'||r[7]===status)).map(r=>[r[0],r[2],r[7],r[4]==='–'?r[4]:`${r[4]} ${r[3]}`,r[10],r[11],r[12],`${r[8]} · ${r[9]}. ${r[13]}`]);
  const budgetTable = rows => table(tr(['ช่วงวันที่','รายการ','สถานะ','ยอดสกุลเดิม','เทียบเป็นบาท','จ่ายแล้ว','เหลือ / ตรวจสอบ','การชำระและหมายเหตุ'],['Dates','Item','Status','Original currency','THB equivalent','Paid','Remaining / verify','Payment and notes']),rows,['','item','','amount','amount','amount','amount','details']);
  function budget() {
    const [,total,paid,left] = trip.totals[0];
    return page(tr(...pages.budget),`${tr('งบสำหรับ 2 คน','Budget for two')} · ${e(trip.asOf)} · ${tr('ยอดเงินบาทใช้อัตราแลกเปลี่ยนในชีต','THB amounts use the spreadsheet exchange rates')}`, `<div class="kpis">${[[tr('ประมาณการทั้งทริป','Estimated trip total'),total],[tr('จ่ายแล้ว','Paid'),paid],[tr('เหลือในงบ','Budget remaining'),left]].map(([label,value])=>`<div class="kpi"><small>${label}</small><b>${e(value)}</b></div>`).join('')}</div>
    <p class="muted">${tr('ยอดเหลือรวมค่าใช้จ่ายเผื่อและส่วนต่าง Airbnb ที่ต้องตรวจ ยอดแลกเงินและวงเงินบัตรเป็นวิธีเตรียมเงินสำหรับรายการเดิม','The remaining budget includes allowances and the Airbnb payment difference to verify. Cash and card figures show how to set aside funds for the same expenses.')}</p>
    <div class="filters"><label>${tr('หมวด','Category')} <select id="budget-category">${categoryOptions.map(x=>`<option value="${e(x)}">${e(tr(categoryLabels[x]||x,x==='ทั้งหมด'?'All':x))}</option>`).join('')}</select></label><label>${tr('สถานะ','Status')} <select id="budget-status">${['ทั้งหมด',...new Set(trip.budget.map(r=>r[7]))].map(x=>`<option value="${e(x)}">${e(x==='ทั้งหมด'?tr('ทั้งหมด','All'):x)}</option>`).join('')}</select></label><small id="budget-count" aria-live="polite">${trip.budget.length} ${tr('รายการ','items')}</small></div><div id="budget-rows">${budgetTable(budgetRows('ทั้งหมด','ทั้งหมด'))}</div>
    <details class="section-details"><summary>${tr('สรุปยอดสำหรับ 2 คนและต่อคน','Totals for two and per person')}</summary>${table(tr(['จำนวนคน','รวม','จ่ายแล้ว','เหลือในงบ'],['Travellers','Total','Paid','Budget remaining']),trip.totals)}${table(tr(['สถานะ','ยอดเทียบบาท','ความหมาย'],['Status','THB equivalent','Meaning']),trip.summary)}</details>
    <details class="section-details"><summary>${tr('เงินสดและวงเงินบัตรที่เตรียม','Cash and card funds to set aside')}</summary>${table(tr(['สกุลเงิน','รายการ','ยอด','ทางเลือก','เทียบบาท','เทียบบาทสูงสุด','หมายเหตุ'],['Currency','Item','Amount','Option','THB equivalent','Maximum THB','Notes']),trip.cash)}${table(tr(['วัน / สถานที่','ผู้รับ / รายการ','สกุลเงิน','เงินสด','USD ที่ต้องซื้อ','เทียบบาท','หมายเหตุ'],['Date / place','Payee / item','Currency','Cash','USD to buy','THB equivalent','Notes']),trip.envelopes)}</details>`);
  }
  function checklist() {
    const done = stored('winter-passage-checks',[]);
    return page(tr(...pages.checklist),tr('รายการที่ยังต้องยืนยัน · เครื่องหมายบันทึกบนเบราว์เซอร์เครื่องนี้','Items to confirm · Checkmarks are saved in this browser'),`<div class="cards">${trip.checks.map(([title,task,context],i)=>`<article class="check-card"><h2><label><input type="checkbox" data-check="${i}" ${done.includes(i)?'checked':''}>${e(title.replace(/^\d+\s*·\s*/,''))}</label></h2><p><b>${e(task)}</b></p><p>${e(context)}</p></article>`).join('')}</div><p class="footnote">${tr('ก่อนข้ามแดนให้ตรวจวันหมดอายุและด่านที่ใช้ได้จากเอกสารจริง รวมถึงสภาพถนนและภูเขากับผู้ให้บริการ','Before crossing, check document validity and permitted borders. Confirm the road and mountain conditions with the operator.')}</p><details class="section-details"><summary>${tr('CrossFit แวะได้ถ้าตารางลงตัว','CrossFit if the schedule allows')}</summary>${table(tr(['ประเทศ','ยิม','สถานะ','ช่วงที่เหมาะ','ผลต่อแพลน','เช็กก่อน'],['Country','Gym','Status','Suggested time','Effect on plan','Check first']),trip.gym.map(r=>r.slice(0,6)))}</details>`);
  }
  function credits() {
    const src = name => `https://commons.wikimedia.org/wiki/File:${name}`;
    return page(tr(...pages.credits),tr('ภาพถ่ายสถานที่และแหล่งข้อมูลของแพลน','Photo credits and sources for the trip plan'),`<ul class="credit-list">${Object.values(pictures).map(([title,,,file,author,license,url])=>`<li>${link(src(file),title)} · ${e(author)} · ${url?link(url,license):e(license)}</li>`).join('')}<li>${link('https://github.com/suvinonpl/winter-passage/blob/main/IMAGE-CREDITS.md',tr('เครดิตภาพประกอบสภาพอากาศ','Weather image credits'))}</li><li>${link('https://www.naturalearthdata.com/downloads/50m-cultural-vectors/','Natural Earth')} · ${tr('ข้อมูลเขตแดนและภูมิประเทศในแผนที่','Map boundaries and geographic data')}</li><li>${link(source,'Christmas Trip 2026–27 Plan')} · ${tr('ข้อมูลแผน ที่พัก ค่าใช้จ่าย และสถานะ ณ','Itinerary, hotel, budget and status information as of')} ${e(trip.asOf)}</li><li>${link('https://open-meteo.com/en/docs','Open-Meteo')} · ${tr('พยากรณ์สูงสุด 16 วัน แสดงตามเวลาท้องถิ่นของแต่ละจุด','Forecasts up to 16 days, in the destination’s local time')}</li></ul>`);
  }

  const renderers = {home,plan,stays,transport,budget,checklist,credits};
  const languageSelect = document.querySelector('#site-language');
  let focusDate = '';
  function render() {
    const [requested,date] = location.hash.slice(1).split('/');
    const name = Object.hasOwn(renderers,requested)?requested:'home';
    document.documentElement.lang = language;
    document.title = `Winter Passage · ${tr(...pages[name])}`;
    languageSelect.value = language;
    document.querySelector('#crumb').textContent = tr(...pages[name]);
    document.querySelector('.top-date').textContent = tr('18 ธ.ค. 2026 – 3 ม.ค. 2027','18 Dec 2026 – 3 Jan 2027');
    document.querySelector('.skip').textContent = tr('ข้ามไปยังเนื้อหา','Skip to content');
    document.querySelector('.brand').setAttribute('aria-label',tr('Winter Passage หน้าแรก','Winter Passage home'));
    document.querySelector('.side-nav').setAttribute('aria-label',tr('เมนูทริป','Trip navigation'));
    document.querySelector('.side-footer span').textContent = tr('เวลาในแพลนเป็นเวลาท้องถิ่น','Times in the plan are local');
    document.querySelector('.side-footer a').textContent = tr('เปิดชีตต้นฉบับ','Open original spreadsheet');
    document.querySelector('.footer a').textContent = tr(...pages.credits);
    for (const nav of document.querySelectorAll('[data-view]')) {
      const label = nav.dataset.view === 'home' ? tr('ภาพรวม','Overview') : tr(...pages[nav.dataset.view]);
      nav.querySelector('.nav-label').textContent = label;
      if (nav.dataset.view === name) nav.setAttribute('aria-current','page');
      else nav.removeAttribute('aria-current');
    }
    view.innerHTML = renderers[name](date);
    if (name==='home' || name==='plan') {
      updateWeatherNodes();
      void weather();
    }
    if (name === 'plan') {
      const active = view.querySelector('[aria-selected="true"]');
      const tabs = active.parentElement;
      tabs.scrollLeft = Math.max(0,active.offsetLeft-tabs.children[0].offsetLeft-tabs.clientWidth/2+active.clientWidth/2);
      if (active.dataset.date === focusDate) active.focus({preventScroll:true});
    }
    focusDate='';
  }
  languageSelect.addEventListener('change', () => {
    language = languageSelect.value === 'en' ? 'en' : 'th';
    persist(languageKey,language);
    render();
  });
  function choose(date) { focusDate=date; if (location.hash !== `#plan/${date}`) location.hash=`plan/${date}`; }
  view.addEventListener('error', event => {
    if (event.target.matches?.('.stay-photo img')) event.target.hidden = true;
  },true);
  view.addEventListener('click', event => {
    if (event.target.closest('#refresh-weather')) void weather(true);
    const tab = event.target.closest('button[data-date]');
    if (tab) choose(tab.dataset.date);
  });
  view.addEventListener('keydown',event=>{
    const tab = event.target.closest('button[data-date]');
    if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const n = days.findIndex(d=>d.date===tab.dataset.date);
    const target = {ArrowLeft:(n+days.length-1)%days.length,ArrowRight:(n+1)%days.length,Home:0,End:days.length-1}[event.key];
    choose(days[target].date);
  });
  view.addEventListener('change',event=>{
    if (event.target.id.startsWith('budget-')) {
      const rows = budgetRows(document.querySelector('#budget-category').value,document.querySelector('#budget-status').value);
      document.querySelector('#budget-count').textContent = `${rows.length} ${tr('รายการ','items')}`;
      document.querySelector('#budget-rows').innerHTML = rows.length?budgetTable(rows):tr('<p>ไม่มีรายการที่ตรงกับตัวกรอง</p>','<p>No items match these filters.</p>');
    }
    if (event.target.matches('[data-check]')) persist('winter-passage-checks',[...view.querySelectorAll('[data-check]:checked')].map(x=>Number(x.dataset.check)));
  });
  window.addEventListener('hashchange',()=>{
    if (location.hash === '#main') return;
    if (!focusDate) window.scrollTo(0,0);
    render();
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view.querySelector('[data-wx]')) void weather();});
  window.setInterval(()=>{if(!document.hidden&&view.querySelector('[data-wx]')) void weather();},maxAge);
  if (location.hash.startsWith('#key=')) history.replaceState(null,'',location.pathname+'#home');
  render();
})();
