(() => {
  'use strict';

  const regions = {
    kz: { name: ['คาซัคสถาน', 'Kazakhstan'], note: ['Almaty, Shymbulak และรอบ Saty · 19–23 และ 31 ธ.ค.', 'Almaty, Shymbulak and Saty · 19–23 and 31 Dec'] },
    kg: { name: ['คีร์กีซสถาน', 'Kyrgyzstan'], note: ['Karakol → ฝั่งใต้ Issyk-Kul → Bishkek · 24–29 ธ.ค.', 'Karakol → south Issyk-Kul → Bishkek · 24–29 Dec'] },
    qa: { name: ['โดฮา', 'Doha'], note: ['เที่ยวเองระหว่างต่อเครื่อง · 2 ม.ค.', 'Self-guided stopover · 2 Jan'] },
  };

  const labels = {
    core: ['ไม่ควรพลาด', 'Must-see'],
    conditional: ['ขึ้นกับสภาพหน้างาน', 'Conditions permitting'],
    optional: ['แวะเพิ่มถ้ามีเวลา', 'Optional stop'],
  };

  // Entries are suggestions for the existing route, not new reservations or access guarantees.
  const stops = [
    ['kz','2026-12-19','conditional','Big Almaty Lake · Alma-Arasan · Ayu-Sai','bal',
      ['เริ่มที่จุดชมทะเลสาบ แล้วเลือกทางเดินสั้นในหุบเขา Alma-Arasan หรือ Ayu-Sai','Start at the lake viewpoint, then pick a short walk in Alma-Arasan or Ayu-Sai Gorge.'],
      ['ขึ้นทะเลสาบเฉพาะเมื่อรถที่ได้รับอนุญาตให้บริการ ถ้าไปไม่ได้ ใช้สองหุบเขาเป็นแผนสำรอง','Use the authorised lake transfer only if it is running. Otherwise, keep the two gorges as the fallback.'],
      [['Big Almaty Lake','Big Almaty Lake viewpoint, Kazakhstan'],['Ayu-Sai','Ayu-Sai Visitor Center, Almaty']]],
    ['kz','2026-12-19','core','Panfilov Park · Ascension Cathedral · Green Bazaar','cathedral',
      ['เก็บโบสถ์ไม้และสวนในย่านเดียวกัน แล้วแวะตลาดหาแอปริคอตแห้ง ถั่ว หรือช็อกโกแลตท้องถิ่น','See the wooden cathedral and park together, then browse the market for dried fruit, nuts or local chocolate.'],
      ['ถ้ากลับจากภูเขาช้า ให้เลือกตลาดก่อนตามเวลาเปิด หรือย้ายจุดที่เหลือไปรอบเมืองวันที่ 31','If the mountain trip runs late, prioritise the market while it is open or move the remaining stops to 31 Dec.'],
      [['Ascension Cathedral','Ascension Cathedral Panfilov Park, Almaty'],['Green Bazaar','Green Bazaar, Almaty']]],
    ['kz','2026-12-20','core','Medeu gondola · Shymbulak','shymbulak',
      ['วิวภูเขาตั้งแต่ช่วงขึ้นกระเช้าจาก Medeu; วันที่ 21 เลือกสกีมือใหม่หรือชมวิวสบาย ๆ ก่อนลงเขา','The ride from Medeu gives mountain views. On 21 Dec, choose a beginner ski session or enjoy the resort views before descending.'],
      ['วันทัวร์ให้ถามผู้จัดเรื่องรับตั๋วกระเช้าขาแรกก่อนซื้อแยก','Check with the tour organiser how to collect the included first gondola ticket before buying another.'],
      [['Medeu cable station','Medeu cable car station, Almaty'],['Shymbulak','Shymbulak Mountain Resort']]],
    ['kz','2026-12-20','conditional','Bogdanovich Glacier','glacier',
      ['จุดชมธารน้ำแข็งเป็นไฮไลต์หลักของทัวร์เดิน ถ้ำน้ำแข็งเป็นกิจกรรมเสริม','The glacier viewpoint is the hike highlight; the ice cave is an optional extra.'],
      ['ไปกับ Altravel เท่านั้นตามแผน ให้ไกด์ประเมินเส้นทาง อุปกรณ์ และการลงถ้ำหน้างาน','Follow the Altravel guide. Let the guide assess the route, equipment and whether to enter the cave.'],
      [['Shymbulak meeting area','Shymbulak cable car base station']]],
    ['kz','2026-12-22','core','Charyn · Valley of Castles','charyn',
      ['ให้จุดชมวิวขอบผา Valley of Castles มาก่อน แล้วค่อยเดินช่วงล่างถ้าทางเหมาะ','Prioritise the Valley of Castles rim viewpoint; add a canyon-floor walk only if conditions allow.'],
      ['Black Canyon และ Moon Canyon เป็นจุดแวะเสริมระหว่างทางไป Saty ตามสภาพถนนและเวลาแสง','Black and Moon Canyons are optional stops on the way to Saty, depending on roads and daylight.'],
      [['Valley of Castles','Valley of Castles Charyn Canyon, Kazakhstan']]],
    ['kz','2026-12-23','core','Kaindy · Lower Kolsai','kaindy',
      ['Kaindy เด่นที่ลำต้นสนในทะเลสาบ; Lower Kolsai เหมาะกับเดินเก็บวิวริมฝั่งและถ่ายภาพภูเขา','Kaindy is the sunken-spruce lake; Lower Kolsai is for shore and mountain views.'],
      ['คงสองทะเลสาบกับ Damir แต่ไม่เพิ่ม Lake 2; จะเดินหรือใช้รถท้องถิ่นช่วงสุดท้ายให้ดูทางวันจริง','Keep both lakes with Damir without adding Lake 2. Choose the last walk or local shuttle on the day.'],
      [['Kaindy','Kaindy Lake Kazakhstan'],['Lower Kolsai','Lower Kolsai Lake Kazakhstan']]],
    ['kz','2026-12-31','core','Arbat · Zhibek Zholy','arbat',
      ['ถนนคนเดินสำหรับกาแฟและซื้อของฝากใกล้ย่านเมืองเก่า ดูไฟเมืองก่อนมื้อส่งท้ายปี','A pedestrian street for coffee, souvenirs and a city walk before New Year’s Eve dinner.'],
      ['Kok-Tobe เป็นตัวเลือกวิวเมือง ไม่ล็อกว่ากระเช้าเปิด ให้ตรวจการเข้าถึงและเวลาวันหยุดก่อน','Kok-Tobe is an optional skyline stop. Check access and holiday hours rather than counting on the cable car.'],
      [['Arbat','Arbat Zhibek Zholy pedestrian street Almaty'],['Kok-Tobe','Kok Tobe Hill Almaty']]],
    ['kg','2026-12-24','optional','Dungan Mosque · Holy Trinity Cathedral','dungan',
      ['สองอาคารไม้คนละสถาปัตยกรรมใน Karakol เหมาะกับช่วงสั้น ๆ ในเมือง','Two distinctive examples of wooden architecture in Karakol, ideal for a short city stop.'],
      ['แวะหลังถึง Karakol หรือหลัง Jeti-Oguz วันที่ 26 เฉพาะถ้ามีเวลาและเปิดให้เข้า','Visit after arriving or after Jeti-Oguz on 26 Dec only if time and opening hours allow.'],
      [['Dungan Mosque','Dungan Mosque Karakol Kyrgyzstan'],['Holy Trinity','Holy Trinity Cathedral Karakol Kyrgyzstan']]],
    ['kg','2026-12-25','conditional','Altyn-Arashan','arashan',
      ['เก็บวิวหุบเขาหิมะ เดินสั้น ๆ และแช่น้ำร้อนถ้าเปิด แล้วกลับ Karakol วันเดียว','See the snowy valley, take a short walk and visit the hot springs if open, then return to Karakol.'],
      ['ขึ้นด้วย UAZ เมื่อ Nuri ยืนยันว่าถนนใช้ได้; ถ้าไปไม่ได้ใช้ Karakol Ski Base เป็นทางเลือก','Use the local UAZ if Nuri confirms access; otherwise consider Karakol Ski Base.'],
      [['Altyn-Arashan','Altyn-Arashan Kyrgyzstan'],['Karakol Ski Base','Karakol Ski Base Kyrgyzstan']]],
    ['kg','2026-12-26','core','Jeti-Oguz · Seven Bulls · Broken Heart','seven-bulls',
      ['เริ่มสองจุดผาหินแดง แล้วค่อยตัดสินใจว่าจะเข้า Kok-Jaiyk ไหม วันนี้ยังกลับมานอน Karakol','Start with the two red-rock viewpoints, then decide on Kok-Jaiyk. Return to Karakol tonight.'],
      ['ใช้พิกัดจุดชมวิว/รีสอร์ต ไม่ใช่สับสนกับหมู่บ้านชื่อเดียวกัน','Use the viewpoint or resort pin, not the similarly named village.'],
      [['Seven Bulls','Seven Bulls Rock Jeti Oguz Kyrgyzstan'],['Broken Heart','Broken Heart Rock Jeti Oguz Kyrgyzstan']]],
    ['kg','2026-12-26','conditional','Kok-Jaiyk · Girl’s Braids','kok-jaiyk',
      ['จุดที่ทำให้คุ้มกับการแยกวัน Jeti-Oguz: ป่าสนและทุ่งในหุบเขา ไม่ใช่แค่ถ่ายรูปหน้าผา','The reason to keep a separate Jeti-Oguz day: pine forest and valley meadow beyond the roadside rocks.'],
      ['ให้ Nuri เช็กสภาพทางและกำหนดเวลากลับ หากไปได้ให้เดินช่วงสั้นก่อน ไม่จำเป็นต้องถึงน้ำตก','Ask Nuri to check the trail and set a turnaround time. A short walk is enough; reaching the waterfall is optional.'],
      [['Kok-Jaiyk','Kok Jaiyk Valley Jeti Oguz Kyrgyzstan']]],
    ['kg','2026-12-27','core','Skazka Canyon · South Issyk-Kul','skazka',
      ['เดินช่วงสั้นชมสันดินสีที่ Fairy Tale Canyon แล้วค่อยเก็บวิวทะเลสาบที่ Ton','Take a short walk past the colourful Fairy Tale Canyon ridges, then enjoy the lake views at Ton.'],
      ['วันที่ 27 ไม่ย้อนกลับไป Jeti-Oguz; ถ้าทางในแคนยอนไม่เหมาะ ให้ใช้เวลาริมทะเลสาบแทน','Do not return to Jeti-Oguz on 27 Dec. If canyon conditions are unsuitable, spend the extra time by the lake.'],
      [['Skazka Canyon','Skazka Fairy Tale Canyon Kyrgyzstan'],['Ton lakeside','Ton Issyk Kul Kyrgyzstan']]],
    ['kg','2026-12-28','core','Burana Tower · Balbals','burana',
      ['ชมอดีตหออะซานของ Balasagun และกลุ่มรูปสลักหิน balbal ในบริเวณเดียวกัน ระหว่างไป Bishkek','See Balasagun’s former minaret and the outdoor balbal stone figures en route to Bishkek.'],
      ['ถ้าเวลาไม่พอ ให้เน้นบริเวณด้านนอกและไม่ต้องขึ้นหอ','If short on time, focus on the grounds and skip climbing the tower.'],
      [['Burana Tower','Burana Tower Tokmok Kyrgyzstan']]],
    ['kg','2026-12-29','conditional','Ala-Archa · Ala-Too Square · Oak Park','ala-archa',
      ['ตัวเลือกนอกเมืองคือเดินช่วงล่างริมแม่น้ำใน Ala-Archa; ถ้าสภาพไม่เหมาะ ใช้ Ala-Too Square และ Oak Park','Try the lower valley riverside in Ala-Archa. If conditions are poor, choose Ala-Too Square and Oak Park in Bishkek.'],
      ['นัดรถรับกลับก่อนออกนอกเมือง ไม่ต้องฝืนเดินเส้นน้ำตกหรือขึ้นทางชัน','Arrange the return ride before leaving Bishkek; the waterfall or steeper trails are not needed.'],
      [['Ala-Archa','Ala-Archa National Park Kyrgyzstan'],['Ala-Too Square','Ala Too Square Bishkek']]],
    ['qa','2027-01-02','core','Dhow Harbour · Corniche · Museum of Islamic Art','mia',
      ['รวมวิวเรือ dhow, เส้นขอบฟ้า West Bay และสถาปัตยกรรมของพิพิธภัณฑ์ไว้ในช่วงเดียว','Combine traditional boats, the West Bay skyline and the museum architecture in one waterfront stop.'],
      ['ถ้าเวลาน้อยให้ชมด้านนอกและริมน้ำก่อน; ค่อยเข้าในพิพิธภัณฑ์ถ้ามีเวลาหลังดูเวลาเปิด','If short on time, prioritise the waterfront and exterior. Go inside only if opening hours and your schedule fit.'],
      [['Dhow Harbour','Dhow Harbour Doha'],['Museum of Islamic Art','Museum of Islamic Art Doha']]],
    ['qa','2027-01-02','core','Souq Waqif','souq',
      ['ให้เวลาตลาดช่วงกินข้าว: ลอง machboos หรือ rigag กับชา karak และดูอินทผลัม เครื่องเทศ หรือของทำมือ','Make the souq your meal stop: try machboos or rigag with karak tea, and browse dates, spices or crafts.'],
      ['อยู่โซนเดียวกับแผนเดินริมน้ำ เหมาะกว่ากระจายหลายย่านก่อนกลับสนามบิน','Pair it with the waterfront instead of adding several districts before the airport.'],
      [['Souq Waqif','Souq Waqif Doha Qatar']]],
    ['qa','2027-01-02','optional','Katara Cultural Village','katara',
      ['ถ้าเหลือเวลา แวะอัฒจันทร์ มัสยิดลายกระเบื้อง และลานริมทะเล','If time remains, visit the amphitheatre, tiled mosque and waterfront promenade.'],
      ['ตัดจุดนี้ออกก่อนถ้าเช็กอินช้า เที่ยวไม่ครบ หรือเวลาไปสนามบินเริ่มตึง','Drop this first if check-in runs late or it cuts into the airport buffer.'],
      [['Katara','Katara Cultural Village Doha']]],
  ];

  const references = [
    ['Facebook · Thai','https://web.facebook.com/groups/792717941981753/posts/1697599878160217/',['โพสต์สาธารณะ: Fairy Tale Canyon บนเส้นทางฝั่งใต้','Public trip report: Fairy Tale Canyon on the south-shore route']],
    ['Facebook · Thai','https://web.facebook.com/groups/792717941981753/permalink/1750555626197975',['กระทู้สาธารณะ: Saty และ Kolsai','Public discussion: Saty and Kolsai']],
    ['Kazakhstan Travel · KK','https://kazakhstan.travel/kz/news/almaty-oblysynda-ne-koruge-bolady',['แหล่งท่องเที่ยว Charyn, Kolsai และ Kaindy','Charyn, Kolsai and Kaindy']],
    ['Destination Karakol · EN','https://destinationkarakol.com/what-to-do/day-trips/',['Jeti-Oguz, Kok-Jaiyk และ Skazka','Jeti-Oguz, Kok-Jaiyk and Skazka']],
    ['Borboru · RU','https://travel.borboru.kg/places/jety-oguz/',['พิกัดทางเข้าหุบเขาและจุดชมวิว','Jeti-Oguz valley and viewpoint access']],
    ['Visit Qatar · AR','https://visitqatar.com/qa-ar/about-qatar/doha',['Doha, Corniche, Souq Waqif และ Katara','Doha, Corniche, Souq Waqif and Katara']],
  ];

  window.renderWinterHighlights = (region,{tr,e,mapLink,link,shortDate,page}) => {
    const active = Object.hasOwn(regions,region) ? region : '';
    const renderPhoto = item => `<figure><a class="highlight-image" href="${e(item.source)}" target="_blank" rel="noopener noreferrer" aria-label="${e(tr('ดูภาพต้นฉบับ: ','Open original photo: ') + tr(...item.label))}"><img loading="lazy" decoding="async" src="${e(item.src)}" width="${item.width}" height="${item.height}" alt="${e(tr(...item.label))}"></a><figcaption><span>${e(tr(...item.label))}</span><small>${link(item.source,item.credit)} · ${item.licenseUrl ? link(item.licenseUrl,item.license) : e(item.license)}</small></figcaption></figure>`;
    const renderCard = ([,day,kind,title,key,why,tip,pins]) => {
      const [ids,best,stay,reviews] = window.WINTER_HIGHLIGHT_VISITS?.[key] ?? [];
      const images=(ids ?? []).map(id=>window.WINTER_HIGHLIGHT_PHOTOS?.[id]).filter(Boolean);
      return `<article class="highlight-card">${images.length ? `<div class="highlight-photos${images.length > 1 ? ' pair' : ''}">${images.map(renderPhoto).join('')}</div>` : ''}<div class="highlight-card-body">
        <div class="highlight-meta"><span class="highlight-badge" data-kind="${kind}">${e(tr(...labels[kind]))}</span><time datetime="${day}">${e(shortDate(day))}</time></div>
        <h3>${e(title)}</h3><p>${e(tr(...why))}</p><p class="highlight-tip">${e(tr(...tip))}</p>
        ${best && stay ? `<dl class="highlight-timing"><div><dt>${tr('ช่วงที่เหมาะ','Best time')}</dt><dd>${e(tr(...best))}</dd></div><div><dt>${tr('เผื่อเวลา','Allow')}</dt><dd>${e(tr(...stay))}</dd></div></dl>` : ''}
        ${reviews?.length ? `<div class="highlight-reviews"><strong>${tr('รีวิวและไกด์','Reviews and guides')}</strong><ul>${reviews.map(([th,en,url])=>`<li>${link(url,tr(th,en))}</li>`).join('')}</ul></div>` : ''}
        <div class="highlight-links"><a href="#plan/${day}">${tr('ดูแพลนวันนั้น','Open this day')}</a>${pins.map(([name,q]) => link(mapLink(q),`${tr('แผนที่','Map')}: ${name}`)).join('')}</div>
      </div></article>`;
    };
    const selector = (key,label) => `<a href="#highlights${key ? '/' + key : ''}"${active === key ? ' aria-current="true"' : ''}>${e(label)}</a>`;
    const groups = Object.entries(regions).filter(([key]) => !active || active === key).map(([key,{name,note}]) => `
      <section class="highlight-region" aria-labelledby="highlight-${key}"><h2 id="highlight-${key}">${e(tr(...name))}</h2><p class="highlight-region-note">${e(tr(...note))}</p>
      <div class="highlight-grid">${stops.filter(stop => stop[0] === key).map(renderCard).join('')}</div></section>`).join('');
    return page(tr('ที่เที่ยวแนะนำ','Sightseeing highlights'),tr('เลือกจุดที่คุ้มเวลาบนเส้นทางเดิม พร้อมพิกัดและลิงก์กลับไปยังแพลนรายวัน','Prioritise stops on the existing route, with map pins and links back to the daily plan'),`
      <div class="highlights">
        <nav class="highlight-controls" aria-label="${tr('กรองตามพื้นที่','Filter by destination')}">${selector('',tr('ทั้งหมด','All destinations'))}${Object.entries(regions).map(([key,{name}]) => selector(key,tr(...name))).join('')}</nav>
        <p class="highlight-intro">${tr('เวลาที่แนะนำเป็นเวลาท้องถิ่นและเป็นค่าประมาณ ไม่รวมรถระหว่างจุด เว้นแต่ระบุไว้ จุดภูเขาให้ยึดสภาพหน้างานและคำแนะนำของไกด์ ภาพถ่ายอาจมาจากคนละฤดู','Suggested times are local estimates and exclude travel between stops unless stated. Follow the guide and local conditions in the mountains. Photos may show a different season.')}</p>
        ${groups}
        <details class="section-details highlight-sources"><summary>${tr('แหล่งรีวิวและข้อมูลอ้างอิง','Review and reference sources')}</summary>
          <p>${tr('ในการ์ดมีลิงก์บทความ รีวิว และวิดีโอตรง ไม่ใช้ลิงก์หน้าค้นหา Facebook อาจแสดงหน้าต่างเข้าสู่ระบบในบางเบราว์เซอร์ จึงมีไกด์ให้อ่านแทน ภาพมาจาก Wikimedia Commons และย่อเป็น WebP พร้อมเครดิตใต้ภาพ','Each card links directly to articles, trip reports or videos, not search results. Facebook may show a login prompt, so an independent guide is also provided. Wikimedia Commons photos are resized and re-encoded to WebP, with credits under each image.')}</p>
          <ul>${references.map(([source,url,detail])=>`<li>${link(url,source)} · ${e(tr(...detail))}</li>`).join('')}</ul>
        </details>
      </div>`);
  };
})();
