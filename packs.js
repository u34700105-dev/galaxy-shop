// ราคาสินค้าหน้าร้าน | auto:true = เติมอัตโนมัติ, ไม่มี = ร้านเติมเอง | price = ราคาขาย (กีบ)
export const PACKS = {
  freefire: {
    groups: [
      { title: "เพชร (Diamond)", items: [
        { id: "ff-33", name: "33 {gem}", price: 15000, auto: true },
        { id: "ff-68", name: "68 {gem}", price: 22000, auto: true },
        { id: "ff-172", name: "172 {gem}", price: 43000, auto: true },
        { id: "ff-310", name: "310 {gem}", price: 71000, auto: true },
        { id: "ff-517", name: "517 {gem}", price: 113000, auto: true },
        { id: "ff-690", name: "690 {gem}", price: 149000, auto: true },
        { id: "ff-1052", name: "1,052 {gem}", price: 219000, auto: true },
        { id: "ff-1801", name: "1,801 {gem}", price: 360000, auto: true },
        { id: "ff-3698", name: "3,698 {gem}", price: 713000, auto: true }
      ]},
      { title: "สมาชิกรายสัปดาห์ / รายเดือน", items: [
        { id: "ff-w200", name: "Weekly Membership Lite", price: 31000, auto: true, note: "รับเพชรรวม 200 เม็ด (60 เม็ดทันที + วันละ 20 เม็ด เป็นเวลา 7 วัน)" },
        { id: "ff-w450", name: "Weekly Membership", price: 54000, auto: true, note: "รับเพชรรวม 450 เม็ด (100 เม็ดทันที + วันละ 50 เม็ด เป็นเวลา 7 วัน) พร้อมสิทธิ์ส่วนลดในร้านค้าประจำวันและสิทธิพิเศษอื่นๆ" },
        { id: "ff-m2600", name: "Monthly Membership", price: 219000, auto: true, note: "รับเพชรรวม 2,600 เม็ด (500 เม็ดทันที + วันละ 70 เม็ด เป็นเวลา 30 วัน) กล่องสุ่มเครื่องประดับนำโชค 15 กล่อง สิทธิ์ร้านค้ายานพาหนะราคาพิเศษ และสิทธิพิเศษอื่นๆ" }
      ]},
      { title: "Booyah Pass", items: [
        { id: "ff-bp", name: "อัปเกรด Booyah Pass", price: 71000, auto: true, note: "ถ้าเปิดสิทธิ์ซีซันนี้แล้ว ซื้อซ้ำจะได้ FF Token 10 เหรียญแทน (ไม่แนะนำให้ซื้อซ้ำในเดือนนี้) รับรางวัลทางกล่องจดหมายในเกม" }
      ]},
      { title: "การเติบโต (แลกรับได้ 1 ครั้งต่อไอดี ตรวจสอบในเกมก่อนซื้อว่าแพ็กนี้ยังวางจำหน่าย)", items: [
        { id: "ff-lv6", name: "การเติบโตระดับ 6", price: 12000, auto: true },
        { id: "ff-lv10", name: "การเติบโตระดับ 10", price: 19000, auto: true },
        { id: "ff-lv15", name: "การเติบโตระดับ 15", price: 19000, auto: true },
        { id: "ff-lv20", name: "การเติบโตระดับ 20", price: 19000, auto: true },
        { id: "ff-lv25", name: "การเติบโตระดับ 25", price: 19000, auto: true },
        { id: "ff-lv30", name: "การเติบโตระดับ 30", price: 24000, auto: true }
      ]}
    ]
  },
  mlbb: {
    idLabel: "UID แล้วเว้นวรรค 1 ครั้ง ตามด้วย Zone ID (เช่น 123456789 1234)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "เพชร (Diamond)", items: [
        { id: "mlb-86", name: "86 {gem} (78 Diamonds +8 Bonus)", price: 39000, auto: true },
        { id: "mlb-172", name: "172 {gem} (156 Diamonds +16 Bonus)", price: 70000, auto: true },
        { id: "mlb-257", name: "257 {gem} (234 Diamonds +23 Bonus)", price: 98000, auto: true },
        { id: "mlb-343", name: "343 {gem} (312 Diamonds +31 Bonus)", price: 130000, auto: true },
        { id: "mlb-429", name: "429 {gem} (390 Diamonds +39 Bonus)", price: 161000, auto: true },
        { id: "mlb-600", name: "600 {gem} (546 Diamonds +54 Bonus)", price: 221000, auto: true },
        { id: "mlb-706", name: "706 {gem} (625 Diamonds +81 Bonus)", price: 253000, auto: true },
        { id: "mlb-792", name: "792 {gem} (703 Diamonds +89 Bonus)", price: 284000, auto: true },
        { id: "mlb-1049", name: "1049 {gem} (937 Diamonds +112 Bonus)", price: 375000, auto: true },
        { id: "mlb-1135", name: "1135 {gem} (1015 Diamonds +120 Bonus)", price: 380000 },
        { id: "mlb-2195", name: "2195 {gem} (1860 Diamonds +335 Bonus)", price: 750000, auto: true },
        { id: "mlb-3688", name: "3688 {gem} (3099 Diamonds +589 Bonus)", price: 1246000, auto: true },
        { id: "mlb-5532", name: "5532 {gem} (4649 Diamonds +883 Bonus)", price: 1875000, auto: true },
        { id: "mlb-9288", name: "9288 {gem} (7740 Diamonds +1548 Bonus)", price: 3111000, auto: true }
      ]},
      { title: "เติมครั้งแรก (โบนัส x2)", items: [
        { id: "mlb-f55", name: "50+5 {gem} (เติมครั้งแรกรับโบนัส 50 ตามในเกม)", price: 27000, auto: true },
        { id: "mlb-f165", name: "150+15 {gem} (เติมครั้งแรกรับโบนัส 150 ตามในเกม)", price: 67000, auto: true },
        { id: "mlb-f275", name: "250+25 {gem} (เติมครั้งแรกรับโบนัส 250 ตามในเกม)", price: 104000, auto: true },
        { id: "mlb-f565", name: "500+65 {gem} (เติมครั้งแรกรับโบนัส 500 ตามในเกม)", price: 205000, auto: true }
      ]},
      { title: "แพ็กพิเศษ / รายสัปดาห์", items: [
        { id: "mlb-elite", name: "Weekly Elite Bundle", price: 27000, auto: true },
        { id: "mlb-wp1", name: "Diamond Weekly Pass", price: 46000, auto: true },
        { id: "mlb-wp2", name: "Diamond Weekly Pass x2", price: 75000 },
        { id: "mlb-wp3", name: "Diamond Weekly Pass x3", price: 112000 },
        { id: "mlb-epic", name: "Monthly Epic Bundle", price: 107000, auto: true },
        { id: "mlb-miya", name: "Twilight Miya Pass", price: 213000, auto: true }
      ]}
    ]
  },
  rov: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "คูปอง (Coupon)", items: [
        { id: "rov-11", name: "11 คูปอง", price: 15000, auto: true },
        { id: "rov-24", name: "24 คูปอง", price: 22000, auto: true },
        { id: "rov-60", name: "60 คูปอง", price: 43000, auto: true },
        { id: "rov-110", name: "110 คูปอง", price: 71000, auto: true },
        { id: "rov-185", name: "185 คูปอง", price: 113000, auto: true },
        { id: "rov-256", name: "256 คูปอง", price: 156000, auto: true },
        { id: "rov-295", name: "295 คูปอง", price: 177000, auto: true },
        { id: "rov-306", name: "306 คูปอง", price: 184000, auto: true },
        { id: "rov-370", name: "370 คูปอง", price: 219000, auto: true },
        { id: "rov-504", name: "504 คูปอง", price: 297000, auto: true },
        { id: "rov-555", name: "555 คูปอง", price: 325000, auto: true },
        { id: "rov-620", name: "620 คูปอง", price: 360000, auto: true },
        { id: "rov-704", name: "704 คูปอง", price: 410000, auto: true },
        { id: "rov-915", name: "915 คูปอง", price: 529000, auto: true },
        { id: "rov-1240", name: "1,240 คูปอง", price: 713000, auto: true },
        { id: "rov-1860", name: "1,860 คูปอง", price: 1067000, auto: true },
        { id: "rov-2480", name: "2,480 คูปอง", price: 1420000, auto: true },
        { id: "rov-2850", name: "2,850 คูปอง", price: 1631000, auto: true },
        { id: "rov-3100", name: "3,100 คูปอง", price: 1772000, auto: true },
        { id: "rov-3720", name: "3,720 คูปอง", price: 2125000, auto: true },
        { id: "rov-4090", name: "4,090 คูปอง", price: 2337000, auto: true },
        { id: "rov-5020", name: "5,020 คูปอง", price: 2867000, auto: true },
        { id: "rov-6200", name: "6,200 คูปอง", price: 3537000, auto: true }
      ]}
    ]
  },
  magicchess: {
    idLabel: "UID (เลขไอดี เว้นวรรค 1 ครั้ง แล้วตามด้วยรหัสต่อท้าย เช่น 123456789012345 ab12c)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "เพชร (Diamonds)", items: [
        { id: "mc-5", name: "5 {gem}", price: 9000, auto: true },
        { id: "mc-11", name: "11 {gem}", price: 12000, auto: true },
        { id: "mc-22", name: "22 {gem}", price: 15000, auto: true },
        { id: "mc-56", name: "56 {gem}", price: 27000, auto: true },
        { id: "mc-112", name: "112 {gem}", price: 47000, auto: true },
        { id: "mc-223", name: "223 {gem}", price: 83000, auto: true },
        { id: "mc-336", name: "336 {gem}", price: 127000, auto: true },
        { id: "mc-570", name: "570 {gem}", price: 203000, auto: true },
        { id: "mc-1163", name: "1,163 {gem}", price: 398000, auto: true },
        { id: "mc-2398", name: "2,398 {gem}", price: 790000, auto: true },
        { id: "mc-6042", name: "6,042 {gem}", price: 1934000, auto: true }
      ]},
      { title: "เติมครั้งแรก (รับได้ 1 ครั้งต่อบัญชี)", items: [
        { id: "mc-100f", name: "100 {gem} (สำหรับการซื้อครั้งแรก)", price: 27000, auto: true },
        { id: "mc-300f", name: "300 {gem} (สำหรับการซื้อครั้งแรก)", price: 67000, auto: true },
        { id: "mc-500f", name: "500 {gem} (สำหรับการซื้อครั้งแรก)", price: 107000, auto: true },
        { id: "mc-1000f", name: "1,000 {gem} (สำหรับการซื้อครั้งแรก)", price: 206000, auto: true }
      ]},
      { title: "แพ็กพิเศษ / รายสัปดาห์", items: [
        { id: "mc-wp", name: "Weekly Pass 65 บาท", price: 47000, auto: true },
        { id: "mc-bfd", name: "Battle for Discounts 35 บาท", price: 29000, auto: true },
        { id: "mc-lukas", name: "Lukas's Battle Bounty 35 บาท", price: 29000, auto: true }
      ]}
    ]
  },
  valorant: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "VALORANT Points", items: [
        { id: "vl-475", name: "475 Points", price: 98000, auto: true },
        { id: "vl-1000", name: "1,000 Points", price: 188000, auto: true },
        { id: "vl-1475", name: "1,475 Points", price: 280000, auto: true },
        { id: "vl-2050", name: "2,050 Points", price: 369000, auto: true },
        { id: "vl-2525", name: "2,525 Points", price: 462000, auto: true },
        { id: "vl-3050", name: "3,050 Points", price: 553000, auto: true },
        { id: "vl-3650", name: "3,650 Points", price: 648000, auto: true },
        { id: "vl-4100", name: "4,100 Points", price: 735000, auto: true },
        { id: "vl-4125", name: "4,125 Points", price: 742000, auto: true },
        { id: "vl-4650", name: "4,650 Points", price: 833000, auto: true },
        { id: "vl-5350", name: "5,350 Points", price: 926000, auto: true },
        { id: "vl-5825", name: "5,825 Points", price: 1022000, auto: true },
        { id: "vl-6350", name: "6,350 Points", price: 1113000, auto: true },
        { id: "vl-6825", name: "6,825 Points", price: 1204000, auto: true },
        { id: "vl-7150", name: "7,150 Points", price: 1281000, auto: true },
        { id: "vl-7400", name: "7,400 Points", price: 1295000, auto: true },
        { id: "vl-7875", name: "7,875 Points", price: 1386000, auto: true },
        { id: "vl-8200", name: "8,200 Points", price: 1463000, auto: true },
        { id: "vl-8400", name: "8,400 Points", price: 1477000, auto: true },
        { id: "vl-8750", name: "8,750 Points", price: 1561000, auto: true },
        { id: "vl-9000", name: "9,000 Points", price: 1575000, auto: true },
        { id: "vl-9475", name: "9,475 Points", price: 1666000, auto: true },
        { id: "vl-9800", name: "9,800 Points", price: 1742000, auto: true },
        { id: "vl-10000", name: "10,000 Points", price: 1756000, auto: true },
        { id: "vl-11000", name: "11,000 Points", price: 1845000, auto: true },
        { id: "vl-12000", name: "12,000 Points", price: 2036000, auto: true },
        { id: "vl-13050", name: "13,050 Points", price: 2218000, auto: true },
        { id: "vl-14650", name: "14,650 Points", price: 2498000, auto: true },
        { id: "vl-16350", name: "16,350 Points", price: 2778000, auto: true },
        { id: "vl-22000", name: "22,000 Points", price: 3701000, auto: true },
        { id: "vl-33000", name: "33,000 Points", price: 5548000, auto: true }
      ]}
    ]
  },
  heartopia: {
    idLabel: "UID (เลขไอดี เว้นวรรค 1 ครั้ง แล้วตามด้วยรหัสต่อท้าย เช่น 123456789012345 ab12c)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Heart Diamond", items: [
        { id: "ht-20", name: "20 Heart Diamond", price: 18000, auto: true },
        { id: "ht-60", name: "60 Heart Diamond (แพ็ก 33 บาท)", price: 32000, auto: true },
        { id: "ht-320", name: "320 Heart Diamond", price: 131000, auto: true },
        { id: "ht-730", name: "730 Heart Diamond (แพ็ก 339 บาท)", price: 255000, auto: true },
        { id: "ht-1370", name: "1,370 Heart Diamond (แพ็ก 639 บาท)", price: 474000, auto: true },
        { id: "ht-2130", name: "2,130 Heart Diamond (แพ็ก 990 บาท)", price: 730000, auto: true },
        { id: "ht-3550", name: "3,550 Heart Diamond (แพ็ก 1,650 บาท)", price: 1211000, auto: true },
        { id: "ht-7050", name: "7,050 Heart Diamond (แพ็ก 3,190 บาท)", price: 2335000, auto: true }
      ]},
      { title: "สมาชิก GAMG", items: [
        { id: "ht-junior", name: "GAMG Junior Membership", price: 21000, auto: true },
        { id: "ht-formal", name: "GAMG Formal Membership", price: 80000, auto: true }
      ]}
    ]
  },
  codm: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "CP (COD Points)", items: [
        { id: "cod-48", name: "48 CP", price: 22000, auto: true },
        { id: "cod-126", name: "126 CP", price: 43000, auto: true },
        { id: "cod-227", name: "227 CP", price: 71000, auto: true },
        { id: "cod-252", name: "252 CP", price: 78000, auto: true },
        { id: "cod-378", name: "378 CP", price: 114000, auto: true },
        { id: "cod-792", name: "792 CP", price: 220000, auto: true },
        { id: "cod-1440", name: "1,440 CP", price: 362000, auto: true },
        { id: "cod-3000", name: "3,000 CP", price: 716000, auto: true }
      ]}
    ]
  },
  wildrift: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "Wild Cores", items: [
        { id: "wr-425", name: "425 Cores", price: 114000, auto: true },
        { id: "wr-1000", name: "1,000 Cores", price: 249000, auto: true },
        { id: "wr-1850", name: "1,850 Cores", price: 434000, auto: true },
        { id: "wr-3275", name: "3,275 Cores", price: 754000, auto: true },
        { id: "wr-4800", name: "4,800 Cores", price: 1074000, auto: true },
        { id: "wr-10000", name: "10,000 Cores", price: 2140000, auto: true }
      ]}
    ]
  },
  pubg: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "UC (Unknown Cash)", items: [
        { id: "pubg-60", name: "60 UC", price: 31000, auto: true },
        { id: "pubg-325", name: "325 UC", price: 124000, auto: true },
        { id: "pubg-660", name: "660 UC", price: 240000, auto: true },
        { id: "pubg-1800", name: "1,800 UC", price: 588000, auto: true },
        { id: "pubg-3850", name: "3,850 UC", price: 1168000, auto: true },
        { id: "pubg-8100", name: "8,100 UC", price: 2328000, auto: true }
      ]}
    ]
  },
  genshin: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Genesis Crystals (ใช้ในเกมหลัก แลกเป็น Primogems)", items: [
        { id: "gi-gc60", name: "60 Genesis Crystals", price: 31000, auto: true },
        { id: "gi-gc330", name: "330 Genesis Crystals (300+30)", price: 128000, auto: true },
        { id: "gi-gc1090", name: "1,090 Genesis Crystals (980+110)", price: 377000, auto: true },
        { id: "gi-gc2240", name: "2,240 Genesis Crystals (1,980+260)", price: 748000, auto: true },
        { id: "gi-gc3880", name: "3,880 Genesis Crystals (3,280+600)", price: 1220000, auto: true },
        { id: "gi-gc8080", name: "8,080 Genesis Crystals (6,480+1,600)", price: 2499000, auto: true }
      ]},
      { title: "พรแห่งดวงจันทร์", items: [
        { id: "gi-welkin", name: "พรแห่งดวงจันทร์ (Blessing of the Welkin Moon)", price: 128000, auto: true }
      ]},
      { title: "Chronal Nexus (ใช้ในโหมด Miliastra Wonderland เท่านั้น ไม่ใช่ Genesis Crystals)", items: [
        { id: "gi-cn60", name: "60 Chronal Nexus", price: 31000, auto: true },
        { id: "gi-cn330", name: "330 Chronal Nexus (300+30)", price: 128000, auto: true },
        { id: "gi-cn1090", name: "1,090 Chronal Nexus (980+110)", price: 377000, auto: true },
        { id: "gi-cn2240", name: "2,240 Chronal Nexus (1,980+260)", price: 748000, auto: true },
        { id: "gi-cn3880", name: "3,880 Chronal Nexus (3,280+600)", price: 1220000, auto: true },
        { id: "gi-cn8080", name: "8,080 Chronal Nexus (6,480+1,600)", price: 2499000, auto: true }
      ]}
    ]
  },
  supersus: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "การ์ดและแพ็ก", items: [
        { id: "ss-weekly", name: "Weekly Card 36 บาท", price: 31000, auto: true },
        { id: "ss-pass", name: "SUPER PASS 180 บาท", price: 126000, auto: true },
        { id: "ss-bundle", name: "SUPER PASS BUNDLE 343 บาท", price: 233000, auto: true },
        { id: "ss-monthly", name: "Monthly Card 361 บาท", price: 245000, auto: true },
        { id: "ss-vip", name: "Super VIP Card 415 บาท", price: 281000, auto: true }
      ]}
    ]
  },
  racingmaster: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "แพ็กพิเศษ / บัตร", items: [
        { id: "rm-starter", name: "แพ็กพิเศษสำหรับมือใหม่ 11 บาท", price: 15000, auto: true },
        { id: "rm-weekly", name: "บัตรรายสัปดาห์ 33 บาท", price: 30000, auto: true },
        { id: "rm-fund", name: "กองทุนพัฒนา 210 บาท", price: 152000, auto: true },
        { id: "rm-season", name: "สัญญาซีซั่นพิเศษ 309 บาท", price: 220000, auto: true }
      ]},
      { title: "Gems", items: [
        { id: "rm-221", name: "221 Gems", price: 76000, auto: true },
        { id: "rm-368", name: "368 Gems", price: 120000, auto: true },
        { id: "rm-735", name: "735 Gems", price: 234000, auto: true },
        { id: "rm-1050", name: "1,050 Gems", price: 337000, auto: true },
        { id: "rm-1470", name: "1,470 Gems", price: 468000, auto: true },
        { id: "rm-2205", name: "2,205 Gems", price: 695000, auto: true },
        { id: "rm-3570", name: "3,570 Gems", price: 1102000, auto: true },
        { id: "rm-6930", name: "6,930 Gems", price: 2135000, auto: true }
      ]}
    ]
  },
  wuwa: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    servers: ["SEA", "Asia (AS)", "America (US)", "Europe (EU)", "Taiwan, Hong Kong, Macau (CN)"],
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบ UID และเลือกเซิร์ฟเวอร์ให้ถูกต้องก่อนชำระ",
    groups: [
      { title: "Lunites", items: [
        { id: "ww-60", name: "60 Lunites", price: 28000 },
        { id: "ww-330", name: "330 Lunites", price: 114000 },
        { id: "ww-1090", name: "1,090 Lunites", price: 334000 },
        { id: "ww-2240", name: "2,240 Lunites", price: 662000 },
        { id: "ww-3880", name: "3,880 Lunites", price: 1079000 },
        { id: "ww-8080", name: "8,080 Lunites", price: 2210000 }
      ]},
      { title: "สมาชิก (Subscription)", items: [
        { id: "ww-sub", name: "Lunite Subscription 179 บาท", price: 114000 }
      ]}
    ]
  },
  dungeon: {
    intro: "เลือกไอดีที่ต้องการ แล้วกดซื้อสินค้า ระบบจะส่งชื่อผู้ใช้และรหัสผ่านให้ทันที ดูย้อนหลังได้ในหน้าประวัติ",
    empty: "ตอนนี้ยังไม่มีรายการ กลับมาดูใหม่เร็วๆ นี้",
    groups: [
      // price: 0 = ยังไม่ตั้งราคา (สีเทา กดไม่ได้) | จำนวนสต๊อกตั้งในหน้าแอดมิน (ปุ่ม ไอดี)
      { title: "ไอดี Blox Fruits", items: [
        { id: "acc-01", name: "ไก่ตัน 3-5หมัด", img: "a32", det: ["3-5 หมัด", "สุ่มผลแดง", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-02", name: "ไก่ตัน 6หมัด", img: "a31", det: ["หมัดก็อด", "สุ่มผลแดง", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-03", name: "ไก่ตันดาบคู่", img: "a30", det: ["ทรันดี ดาบคู่", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-04", name: "ไก่ตันผลพระ", img: "a29", det: ["ผลพระ", "สุ่มดาบคู่ 70%", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-05", name: "ไก่ตันผลช้าง", img: "a28", det: ["ผลช้าง", "สุ่มดาบคู่ 70%", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-06", name: "ไก่ตันผลไดโนเสาร์", img: "a27", det: ["ผลไดโนเสาร์", "6 หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-07", name: "ไก่ตันผลแรงโน้มถ่วง", img: "a26", det: ["ผลแรงโน้มถ่วง", "สุ่มดาบคู่ 70%", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-08", name: "ไก่ตันผลแก๊ส", img: "a25", det: ["ผลแก๊ส", "สุ่มดาบ 70%", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-09", name: "ไก่ตันผลประตู", img: "a24", det: ["ผลประตู", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-10", name: "ไก่ตันผลเยติ", img: "a23", det: ["ผลเยติ", "สุ่มดาบคู่ 70%", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-11", name: "ไก่ตันผลเสือ", img: "a22", det: ["ผลเสือ", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-12", name: "ไก่ตันผลจิ้งจอก", img: "a21", det: ["ผลจิ้งจอก", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-13", name: "ไก่ตันผลคอนโทล", img: "a20", det: ["ผลควบคุม", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-14", name: "ไก่ตัน 2ผลแดง", img: "a19", det: ["2ผลแดง", "หมัดก็อด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-15", name: "7หมัด เผ่ากูลV4 ขั้น10", img: "a18", det: ["ทรันดี เผ่ากูล + 7หมัด", "ดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-16", name: "7หมัด เผ่าไซบอร์กV4 ขั้น10", img: "a17", det: ["ทรันดี เผ่าไซบอร์ก + 7หมัด", "ดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-17", name: "7หมัด เผ่าเงือกV4 ขั้น10", img: "a16", det: ["ทรันดี เผ่าเงือก + 7หมัด", "ดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-18", name: "7หมัด เผ่าสกายV4 ขั้น10", img: "a15", det: ["ทรันดี เผ่าสกาย + 7หมัด", "สุ่มดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-19", name: "7หมัด เผ่ามิ้งค์V4 ขั้น10", img: "a14", det: ["ทรันดี เผ่ามิ้งค์ + 7หมัด", "ดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-20", name: "ไก่ตัน เผ่ากูลV4 ขั้น10", img: "a18", det: ["เผ่ากูลV4 ขั้น10", "ดาบคู่โอเด้ง", "สุ่มสมอเรือ", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-21", name: "ไก่ตัน เผ่าเงือกV4 ขั้น10", img: "a16", det: ["เผ่าเงือกV4 ขั้น10", "ดาบคู่โอเด้ง", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-22", name: "ไก่ตัน เผ่าสกายV4 ขั้น10", img: "a15", det: ["เผ่าสกายV4 ขั้น10", "ดาบคู่โอเด้ง", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-23", name: "ไก่ตัน เผ่ามนุษย์V4 ขั้น10", img: "a13", det: ["เผ่ามนุษย์V4 ขั้น10", "ดาบคู่โอเด้ง", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-24", name: "ไก่ตัน เผ่ามิ้งค์V4 ขั้น10", img: "a14", det: ["เผ่ามิ้งค์V4 ขั้น10", "ดาบคู่โอเด้ง", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-25", name: "เทพตันเผ่ามังกร", img: "a11", det: ["ทรันดี เผ่ามังกรV4 T10", "7หมัด + ดาบคู่", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-26", name: "ไก่ตันเผ่ามังกร สุ่มดาบคู่โอเด้ง", img: "a10", det: ["เผ่ามังกรV4 T10", "สุ่มดาบคู่โอเด้ง", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-27", name: "ไก่ตันเผ่ามังกรT10 + โมจิตื่น", img: "a03", det: ["เผ่ามังกรV4 T10", "โมจิตื่น", "สุ่มดาบคู่", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-28", name: "ไก่ตันผลโมจิ", img: "a09", det: ["ผลโมจิ", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-29", name: "ไก่ตันผลตื่น", img: "a08", det: ["สุ่มผลตื่น", "หมัดก็อด", "สุ่มดาบคู่โอเด้ง", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-30", name: "ไก่ตัน 7หมัด", img: "a07", det: ["7หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-31", name: "7หมัด ดาบคู่", img: "a06", det: ["ทรันดี 7หมัด", "ทรันดี ดาบคู่", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-32", name: "ไก่ตันโมจิตื่น", img: "a05", det: ["โมจิตื่น ทุกสกิล", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-33", name: "ไก่ตันโมจิตื่น + ดาบคู่", img: "a04", det: ["ทรันดี โมจิตื่น + ดาบคู่", "6หมัด", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-34", name: "ไก่ตัน โมจิตื่น ดาบคู่ + เผ่าV4T10", img: "a03", det: ["โมจิตื่น + เผ่าV4 ขั้น10", "6หมัด + ดาบคู่", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-35", name: "ไก่ตัน โมจิตื่น ดาบคู่ + เผ่าพิเศษT10", img: "a03", det: ["โมจิตื่น + ไซบอร์กกูลV4 ขั้น10", "6หมัด + ดาบคู่", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-36", name: "7หมัด เผ่ามนุษย์V4 ขั้น10", img: "a13", det: ["ทรันดี เผ่ามนุษย์V4 + 7หมัด", "สุ่มดาบคู่โอเด้ง + สมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-37", name: "7หมัด เผ่าV4 ขั้น10", img: "a02", det: ["เผ่าV4 ขั้น10 + 7หมัด", "ดาบคู่โอเด้ง + สุ่มสมอเรือ", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-38", name: "ไก่ตัน เผ่าไซบอร์กV4 ขั้น10", img: "a01", det: ["เผ่าไซบอร์กV4 ขั้น10", "ดาบคู่โอเด้ง", "หมัดก็อด (6หมัด)", "LV.2800(MAX)"], price: 0, stock: 0 },
        { id: "acc-39", name: "ไก่ตันเผ่าV4 ขั้น10", img: "a12", det: ["ทรันดี เผ่าV4 ขั้น10 (สุ่มเผ่า)", "ดาบคู่", "6หมัด", "LV.2650(MAX)"], price: 0, stock: 0 }
      ]}
    ]
  },
  fruits: {
    idLabel: "ชื่อผู้ใช้ Roblox (Username)",
    intro: "กรอกชื่อผู้ใช้ Roblox เลือกผลที่ต้องการ แล้วกดสั่งซื้อ ทางร้านจะส่งผลให้ในเกม ห้ามกรอกรหัสผ่านเกม",
    warn: "{warn} กรุณาตรวจสอบในเกมว่าถึงเลเวล 700 และไปถึงทะเลที่ 2 แล้ว และมีผลที่สามารถเทรดได้\nก่อนสั่งซื้อ ต้องมีผลราคาถูก (ผลกาก) ไว้ 1 ลูก สำหรับใช้เทรดรับผลที่สั่ง",
    introOut: "",
    groups: [
      { title: "ผลปีศาจ", items: [
        // stock: 0 = ไม่มีสต๊อก (แสดงเป็นสีเทา กดไม่ได้) | stock: 0 = มีของ
        { id: "fruit-dragon", name: "Dragon", img: "f01", price: 500000, stock: 0, tag: "พิเศษ", variants: [
          { id: "fruit-dragon-cn", name: "Dragon (มังกรจีน)", price: 500000 },
          { id: "fruit-dragon-jp", name: "Dragon (มังกรญี่ปุ่น)", price: 500000 }
        ] },
        { id: "fruit-pamigil", name: "PAMIGIL", img: "f02", price: 20000, stock: 0 },
        { id: "fruit-kitsune", name: "Kitsune", img: "f03", price: 65000, stock: 0 },
        { id: "fruit-magnet", name: "Magnet", img: "f04", price: 50000, stock: 0 },
        { id: "fruit-tiger", name: "Tiger", img: "f05", price: 25000, stock: 0 },
        { id: "fruit-yeti", name: "Yeti", img: "f06", price: 20000, stock: 0 },
        { id: "fruit-spirit", name: "Spirit", img: "f07", price: 20000, stock: 0 },
        { id: "fruit-gas", name: "Gas", img: "f08", price: 15000, stock: 0 },
        { id: "fruit-kamandag", name: "Kamandag", img: "f09", price: 20000, stock: 0 },
        { id: "fruit-lilim", name: "Lilim", img: "f10", price: 15000, stock: 0 },
        { id: "fruit-tinapay", name: "Tinapay", img: "f11", price: 15000, stock: 0 },
        { id: "fruit-mimmoth", name: "Mammoth", img: "f12", price: 15000, stock: 0 },
        { id: "fruit-trex", name: "T-Rex", img: "f13", price: 15000, stock: 0 },
        { id: "fruit-gravidad", name: "Gravedad", img: "f14", price: 15000, stock: 0 }
      ]}
    ]
  }
};

// แพ็กเก่าที่เลิกขายแล้ว เก็บไว้ให้หน้า admin ยังคิดราคาออเดอร์เก่าที่ค้างอยู่ได้ (ไม่แสดงในหน้าร้าน)
const LEGACY = [
  { id: "ml-55", name: "55 {gem}", price: 19000 },
  { id: "ml-86", name: "86 {gem} (78+8)", price: 29000 },
  { id: "ml-172", name: "172 {gem}", price: 52000 },
  { id: "ml-257", name: "257 {gem} (234+23)", price: 86000 },
  { id: "ml-275", name: "275 {gem}", price: 84000 },
  { id: "ml-320", name: "320 {gem}", price: 97000 },
  { id: "ml-344", name: "344 {gem}", price: 106000 },
  { id: "ml-422", name: "422 {gem}", price: 136000 },
  { id: "ml-565", name: "565 {gem}", price: 170000 },
  { id: "ml-706", name: "706 {gem} (625+81)", price: 216000 },
  { id: "ml-1130", name: "1,130 {gem}", price: 356000 },
  { id: "ml-1412", name: "1,412 {gem}", price: 436000 },
  { id: "ml-2195", name: "2,195 {gem}", price: 666000 },
  { id: "ml-3698", name: "3,698 {gem} (3099+589)", price: 1095000 },
  { id: "ml-4000", name: "4,000 {gem}", price: 1189000 },
  { id: "ml-5532", name: "5,532 {gem} (4649+883)", price: 1630000 },
  { id: "ml-6044", name: "6,044 {gem}", price: 1790000 },
  { id: "ml-7030", name: "7,030 {gem}", price: 2100000 },
  { id: "ml-9288", name: "9,288 {gem} (7740+1548)", price: 2700000 },
  { id: "ml-10080", name: "10,080 {gem}", price: 2755000 },
  { id: "ml-f50", name: "50 {gem} + 50 {gem}", price: 18000 },
  { id: "ml-f165", name: "165 {gem} (150+15)", price: 52000 },
  { id: "ml-f250", name: "250 {gem} + 250 {gem} (250+25)", price: 86000 },
  { id: "ml-f500", name: "500 {gem} + 500 {gem} (500+55)", price: 172000 },
  { id: "ml-elite", name: "Weekly Elite Bundle", price: 18000 },
  { id: "ml-wk2", name: "การ์ดรายสัปดาห์ x2", price: 69000 },
  { id: "ml-wk3", name: "การ์ดรายสัปดาห์ x3", price: 104000 },
  { id: "ml-daily220", name: "แพ็กรับเพชรรายวัน", price: 35000 },
  { id: "ml-epic275", name: "แพ็ก Epic 275 {gem} (จำกัดเดือนละ 1 ครั้ง)", price: 90000 },
  { id: "ml-thavay", name: "Thavay Lai", price: 176000 }
];

export function findPack(id) {
  for (const k in PACKS) for (const g of PACKS[k].groups) for (const p of g.items) {
    if (p.id === id) return p;
    if (p.variants) for (const v of p.variants) if (v.id === id) return v;
  }
  for (const p of LEGACY) if (p.id === id) return p;
  return null;
}
