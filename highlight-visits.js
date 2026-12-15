// Suggested local visit windows and on-site time for the existing winter itinerary.
(() => {
  'use strict';
  const almaty = 'https://charyn.kz/eng/cities/almaty/';
  const kzRegion = 'https://kazakhstan.travel/en/news/things-to-do-in-almaty-region';
  const karakol = 'https://destinationkarakol.com/what-to-do/day-trips/';
  const dohaReport = 'https://tickettoadventures.wordpress.com/2018/08/06/qatar-doha-stopover-what-to-see-and-do/';
  // รูป, ช่วงเวลาไทย/อังกฤษ, ระยะเวลาไทย/อังกฤษ, ลิงก์บทความตรง
  window.WINTER_HIGHLIGHT_VISITS = {
    bal: [['bal'], ['เช้า · เริ่มที่ทะเลสาบถ้ารถที่ได้รับอนุญาตให้บริการ','Morning · lake first if the authorised transfer runs'], ['ทะเลสาบ 30–60 นาที; หุบเขา 30–60 นาทีต่อจุด','Lake 30–60 min; gorges 30–60 min each'], [
      ['ไกด์ Big Almaty Lake','Big Almaty Lake guide','https://almatylocal.com/big-almaty-lake/'],['คู่มือ Alma-Arasan','Alma-Arasan visit guide','https://bigalmatylake.org/plan-your-visit/'],
    ]],
    cathedral: [['cathedral','green-bazaar'], ['บ่ายหลังกลับจากภูเขา · เข้าตลาดก่อนถ้ายังเปิด','Afternoon after the mountains · market first if open'], ['รวม 1½–2 ชม.','1½–2 hr total'], [
      ['ไกด์เดินเที่ยว Almaty','Almaty walking guide',almaty],['รีวิวทริป Almaty','Almaty trip report','https://www.reddit.com/r/travel/comments/1rtiom5/trip_report_7_days_in_almaty_kazakhstan/'],
    ]],
    shymbulak: [['shymbulak'], ['20 ธ.ค. ตามนัดไกด์; ถ้าจะเล่นสกีให้ใช้เช้าวันที่ 21','20 Dec: guide’s meeting time; ski on the morning of 21 Dec if going'], ['ชมวิว 1–2 ชม.; สกีมือใหม่ 2–3 ชม. เผื่อเวลาคิวเพิ่ม','Views 1–2 hr; beginner skiing 2–3 hr, plus any queues'], [
      ['ไกด์กระเช้าและสกี','Gondola and ski guide','https://kazakhstan-tour.com/en/ski-resorts/shymbulak/'],
    ]],
    glacier: [['glacier'], ['เช้าตามนัด Altravel · อย่าวางกิจกรรมตายตัวต่อทันที','Morning at Altravel’s meeting time · avoid a fixed booking immediately afterwards'], ['กันไว้ครึ่งวันถึงเต็มวัน; เวลาจริงให้ผู้จัดยืนยัน','Allow half to a full day; confirm actual timing with the organiser'], [
      ['ภาพและตัวอย่างเส้นทาง (คู่มือผู้จัดรายอื่น)','Route and photos (another operator’s guide)','https://melontravel.kz/en/lednik-bogdanovicha-iz-almaty'],
    ]],
    charyn: [['charyn'], ['สายถึงต้นบ่าย · แวะ Valley of Castles ก่อน','Late morning to early afternoon · Valley of Castles first'], ['จุดหลัก 1–2 ชม.; Black/Moon เผื่อจุดละ 15–30 นาทีถ้าแวะ','Main stop 1–2 hr; allow 15–30 min each for Black/Moon if added'], [
      ['ไกด์ Valley of Castles','Valley of Castles guide',kzRegion],['รีวิวทริปจริง: แคนยอนกับทะเลสาบ','Firsthand canyon and lakes trip report','https://almatylocal.com/kolsai-kaindy-charyn/'],
    ]],
    kaindy: [['kaindy','kolsai'], ['เช้า Kaindy · หลังเที่ยง Lower Kolsai ถ้าทางเปิด','Kaindy in the morning · Lower Kolsai after midday if accessible'], ['Kaindy 1½–2½ ชม. รวมเดินช่วงท้าย; Kolsai 45–90 นาที','Kaindy 1½–2½ hr including final approach; Kolsai 45–90 min'], [
      ['ไกด์ Kaindy และ Kolsai','Kaindy and Kolsai guide',kzRegion],['รีวิวเดินทาง Kaindy–Kolsai','Firsthand Kaindy and Kolsai trip report','https://almatylocal.com/kolsai-kaindy-charyn/'],
    ]],
    arbat: [['arbat'], ['สายถึงบ่ายวันที่ 31 ก่อนมื้อเย็นส่งท้ายปี','Late morning or afternoon on 31 Dec, before dinner'], ['Arbat 45–90 นาที; Kok-Tobe เผื่ออีก 1–1½ ชม. ถ้าเข้าได้','Arbat 45–90 min; add about 1–1½ hr for Kok-Tobe if accessible'], [
      ['ไกด์ Arbat และร้านย่านเมืองเก่า','Arbat street guide','https://yesgo.io/kazakhstan/almaty/almaty-arbat'],['ไกด์ Kok-Tobe','Kok-Tobe access guide','https://charyn.kz/eng/places/kok-tobe/'],
    ]],
    dungan: [['dungan','holy-trinity'], ['กลางวัน · ถ้าวันที่ 24 ถึงค่ำ ค่อยแวะวันที่ 26 ถ้ากลับเข้าเมืองทัน','Daylight · if arrival on 24 Dec is late, try after Jeti-Oguz on 26 Dec if time allows'], ['45–75 นาทีสำหรับสองจุด','45–75 min for both sights'], [
      ['แผนเดินเมือง Karakol (PDF)','Karakol walking guide (PDF)','https://destinationkarakol.com/wp-content/uploads/2018/03/Walking-Tour-A5.pdf#page=2'],
    ]],
    arashan: [['arashan'], ['ออกเช้ากับ Nuri · นัดเวลากลับให้ทันแสงก่อนออก','Early with Nuri · agree a daylight turnaround before leaving'], ['อยู่หุบเขาราว 2–3 ชม.; กันทั้งวันเมื่อรวมรถ UAZ','About 2–3 hr in the valley; allow the full day including the UAZ'], [
      ['รีวิวเดินทางและบ่อน้ำร้อน','Firsthand valley and hot-springs guide','https://mostlymountain.com/altyn-arashan/'],['ข้อมูลรถฤดูหนาว (ผู้ให้บริการ)','Winter UAZ information (operator)','https://arashantransfer.com/winter/'],
    ]],
    'seven-bulls': [['seven-bulls','broken-heart'], ['ช่วงเช้าวันที่ 26 ก่อนตัดสินใจเดินต่อ Kok-Jaiyk','Morning of 26 Dec, before deciding on Kok-Jaiyk'], ['45–75 นาทีสำหรับสองจุดชมวิว','45–75 min for the two viewpoints'], [
      ['ไกด์ขับไปจุดชมวิวจริง','Seven Bulls by-car guide','https://nomadicatrip.com/journal/jeti-oguz-by-car/'],['ข้อมูลจาก Destination Karakol','Destination Karakol guide',karakol],
    ]],
    'kok-jaiyk': [['kok-jaiyk'], ['สายวันที่ 26 หลังดู Seven Bulls · ให้ Nuri กำหนดเวลากลับ','Late morning on 26 Dec after Seven Bulls · agree a turnaround with Nuri'], ['เดินช่วงสั้น 1–2 ชม.; ถ้าจะไปน้ำตก ให้ไกด์ประเมินเพิ่ม','Allow 1–2 hr for a short walk; ask the guide before adding the waterfall'], [
      ['ไกด์หุบเขาพร้อมภาพและพิกัด','Valley guide with photos and map','https://kyrgyzmap.com/place/kok-jaiyk-valley/'],['เรื่องเล่าและเส้นทางไปน้ำตก','Waterfall route description','https://kyrgyzseasons.com/en/routes/jeti-oguz-to-maiden-braids-waterfall'],
    ]],
    skazka: [['skazka'], ['เที่ยงถึงบ่ายต้นวันที่ 27 · ไป Ton ต่อก่อนแสงหมด','Midday to early afternoon on 27 Dec · continue to Ton in daylight'], ['แคนยอน 45–90 นาที; ริมทะเลสาบอีก 20–40 นาทีถ้าทัน','Canyon 45–90 min; lakeshore another 20–40 min if time allows'], [
      ['ไกด์ Skazka Canyon','Skazka Canyon guide','https://thisis-kyrgyzstan.com/guides/skazka-canyon-guide'],['โพสต์ทริปฝั่งใต้ (Facebook อาจถามให้เข้าสู่ระบบ)','South-shore trip post (Facebook may prompt sign-in)','https://web.facebook.com/groups/792717941981753/posts/1697599878160217/'],
    ]],
    burana: [['burana'], ['กลางวันหรือบ่ายต้นวันที่ 28 ก่อนเข้า Bishkek','Midday or early afternoon on 28 Dec, before Bishkek'], ['45–75 นาทีสำหรับหอและรูปสลักหิน','45–75 min for the tower and stone figures'], [
      ['บทความเที่ยว Burana และ Ala-Archa','Burana and Ala-Archa day-trip article','https://www.visaja.com/kyrgyzstan/travel/ala-archa-and-the-burana-tower'],['คู่มือจุดแวะรอบ Bishkek','Bishkek region guide','https://travel.borboru.kg/en/regions/bishkek/'],
    ]],
    'ala-archa': [['ala-archa'], ['เช้าวันที่ 29 · นัดรถรับกลับก่อนออก','Morning of 29 Dec · arrange the return ride first'], ['เดินช่วงล่าง 1½–2½ ชม.; แผนสำรองในเมือง 1–2 ชม.','Lower valley 1½–2½ hr; Bishkek city fallback 1–2 hr'], [
      ['บทความเที่ยว Ala-Archa','Ala-Archa day-trip article','https://www.visaja.com/kyrgyzstan/travel/ala-archa-and-the-burana-tower'],
    ]],
    mia: [['mia'], ['บ่ายวันที่ 2 ม.ค. หลังพัก · ต่อ Souq Waqif','Afternoon on 2 Jan after resting · then Souq Waqif'], ['ริมน้ำ 45–75 นาที; ถ้าเข้าชมพิพิธภัณฑ์เพิ่ม 1–2 ชม.','Waterfront 45–75 min; add 1–2 hr if visiting the museum'], [
      ['รีวิวเที่ยว Doha ช่วงต่อเครื่อง','Firsthand Doha stopover report',dohaReport],['ไกด์เส้นทางริมน้ำและตลาด','Museum and souq route guide','https://www.doha-trip.com/guides/doha-stopover-museums-and-souq/'],
    ]],
    souq: [['souq'], ['เย็นวันที่ 2 ม.ค. · หลังเดินริมน้ำ เหมาะกับมื้อเย็น','Evening on 2 Jan after the waterfront · make this the dinner stop'], ['1½–2 ชม. รวมเดินตลาดและกินข้าว','1½–2 hr for browsing and dinner'], [
      ['รีวิวเที่ยว Doha ช่วงต่อเครื่อง','Firsthand Doha stopover report',dohaReport],['คู่มือร้านและจุดเดินในตลาด','Souq stalls and food guide','https://visitqatar.com/intl-en/things-to-do/shopping/souqs/souq-waqif'],
    ]],
    katara: [['katara'], ['ถ้าพักเสร็จเร็ว ใช้ช่วงเที่ยงถึงบ่ายต้นก่อนเข้าโซนริมน้ำ','If rested early, go at midday or early afternoon before the waterfront'], ['60–90 นาที ไม่รวมเวลาเดินทางแยกย่าน','60–90 min, excluding travel between districts'], [
      ['รีวิวแวะ Katara ระหว่างต่อเครื่อง','Firsthand stopover report with Katara',dohaReport],['ไกด์มัสยิดและอัฒจันทร์','Mosque and amphitheatre guide','https://visitqatar.com/intl-en/things-to-do/art-culture/katara-cultural-village'],
    ]],
  };
})();
