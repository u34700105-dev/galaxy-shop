// ราคาสินค้าหน้าร้าน (แพ็กที่มี thb = เติมอัตโนมัติ ราคาคำนวณสดจาก thb × config/shop ใน Firebase; price คือค่าสำรอง) | auto:true = เติมอัตโนมัติ, ไม่มี = ร้านเติมเอง | price = ราคาขาย (กีบ)
export const PACKS = {
  freefire: {
    groups: [
      { title: "เพชร (Diamond)", items: [
        { id: "ff-33", name: "33 {gem}", price: 9500, auto: true, thb: 9.95 },
        { id: "ff-68", name: "68 {gem}", price: 16500, auto: true, thb: 19.9 },
        { id: "ff-101", name: "101 {gem}", price: 23500, auto: true, thb: 29.84 },
        { id: "ff-172", name: "172 {gem}", price: 37500, auto: true, thb: 49.85 },
        { id: "ff-240", name: "240 {gem}", price: 51500, auto: true, thb: 69.74 },
        { id: "ff-310", name: "310 {gem}", price: 65500, auto: true, thb: 89.74 },
        { id: "ff-517", name: "517 {gem}", price: 107000, auto: true, thb: 149.64 },
        { id: "ff-690", name: "690 {gem}", price: 142000, auto: true, thb: 199.6 },
        { id: "ff-862", name: "862 {gem}", price: 176500, auto: true, thb: 249.44 },
        { id: "ff-1052", name: "1,052 {gem}", price: 211500, auto: true, thb: 299.39 },
        { id: "ff-1380", name: "1,380 {gem}", price: 281000, auto: true, thb: 399.19 },
        { id: "ff-1569", name: "1,569 {gem}", price: 315500, auto: true, thb: 449.04 },
        { id: "ff-1801", name: "1,801 {gem}", price: 350500, auto: true, thb: 498.99 },
        { id: "ff-2111", name: "2,111 {gem}", price: 413000, auto: true, thb: 588.73 },
        { id: "ff-2318", name: "2,318 {gem}", price: 455000, auto: true, thb: 648.63 },
        { id: "ff-2491", name: "2,491 {gem}", price: 489500, auto: true, thb: 698.58 },
        { id: "ff-2853", name: "2,853 {gem}", price: 559000, auto: true, thb: 798.38 },
        { id: "ff-3370", name: "3,370 {gem}", price: 663500, auto: true, thb: 948.03 },
        { id: "ff-3698", name: "3,698 {gem}", price: 698000, auto: true, thb: 997.87 },
        { id: "ff-7396", name: "7,396 {gem}", price: 1393500, auto: true, thb: 1995.74 },
        { id: "ff-59168", name: "59,168 {gem}", price: 11129500, auto: true, thb: 15965.94 },
        { id: "ff-184900", name: "184,900 {gem}", price: 34666500, auto: true, thb: 49739.99 }
      ]},
      { title: "สมาชิกรายสัปดาห์ / รายเดือน", items: [
        { id: "ff-w200", name: "Weekly Membership Lite", price: 26500, auto: true, thb: 33.84, note: "รับเพชรรวม 200 เม็ด (60 เม็ดทันที + วันละ 20 เม็ด เป็นเวลา 7 วัน)" },
        { id: "ff-w450", name: "Weekly Membership", price: 49000, auto: true, thb: 66.46, note: "รับเพชรรวม 450 เม็ด (100 เม็ดทันที + วันละ 50 เม็ด เป็นเวลา 7 วัน) พร้อมสิทธิ์ส่วนลดในร้านค้าประจำวันและสิทธิพิเศษอื่นๆ" },
        { id: "ff-m2600", name: "Monthly Membership", price: 211500, auto: true, thb: 299.39, note: "รับเพชรรวม 2,600 เม็ด (500 เม็ดทันที + วันละ 70 เม็ด เป็นเวลา 30 วัน) กล่องสุ่มเครื่องประดับนำโชค 15 กล่อง สิทธิ์ร้านค้ายานพาหนะราคาพิเศษ และสิทธิพิเศษอื่นๆ" }
      ]},
      { title: "Booyah Pass", items: [
        { id: "ff-bp", name: "อัปเกรด Booyah Pass", price: 65500, auto: true, thb: 89.74, note: "ถ้าเปิดสิทธิ์ซีซันนี้แล้ว ซื้อซ้ำจะได้ FF Token 10 เหรียญแทน (ไม่แนะนำให้ซื้อซ้ำในเดือนนี้) รับรางวัลทางกล่องจดหมายในเกม" }
      ]},
      { title: "การเติบโต (แลกรับได้ 1 ครั้งต่อไอดี ตรวจสอบในเกมก่อนซื้อว่าแพ็กนี้ยังวางจำหน่าย)", items: [
        { id: "ff-lv6", name: "การเติบโตระดับ 6", price: 7500, auto: true, thb: 6.66 },
        { id: "ff-lv10", name: "การเติบโตระดับ 10", price: 14500, auto: true, thb: 16.6 },
        { id: "ff-lv15", name: "การเติบโตระดับ 15", price: 14500, auto: true, thb: 16.6 },
        { id: "ff-lv20", name: "การเติบโตระดับ 20", price: 14500, auto: true, thb: 16.6 },
        { id: "ff-lv25", name: "การเติบโตระดับ 25", price: 14500, auto: true, thb: 16.6 },
        { id: "ff-lv30", name: "การเติบโตระดับ 30", price: 19000, auto: true, thb: 23.23 }
      ]}
    ]
  },
  mlbb: {
    idLabel: "UID แล้วเว้นวรรค 1 ครั้ง ตามด้วย Zone ID (เช่น 123456789 1234)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "เพชร (Diamond)", items: [
        { id: "mlb-86", name: "86 {gem} (78 Diamonds +8 Bonus)", price: 33500, auto: true, thb: 44.36 },
        { id: "mlb-172", name: "172 {gem} (156 Diamonds +16 Bonus)", price: 64000, auto: true, thb: 88.05 },
        { id: "mlb-257", name: "257 {gem} (234 Diamonds +23 Bonus)", price: 92500, auto: true, thb: 128.69 },
        { id: "mlb-275", name: "275 {gem} (250 Diamonds +25 Bonus)", price: 97500, auto: true, thb: 135.84 },
        { id: "mlb-343", name: "343 {gem} (312 Diamonds +31 Bonus)", price: 123500, auto: true, thb: 173.05 },
        { id: "mlb-429", name: "429 {gem} (390 Diamonds +39 Bonus)", price: 154000, auto: true, thb: 216.74 },
        { id: "mlb-600", name: "600 {gem} (546 Diamonds +54 Bonus)", price: 213000, auto: true, thb: 301.74 },
        { id: "mlb-706", name: "706 {gem} (625 Diamonds +81 Bonus)", price: 244500, auto: true, thb: 347.23 },
        { id: "mlb-792", name: "792 {gem} (703 Diamonds +89 Bonus)", price: 275500, auto: true, thb: 391.6 },
        { id: "mlb-1049", name: "1049 {gem} (937 Diamonds +112 Bonus)", price: 365500, auto: true, thb: 520.29 },
        { id: "mlb-1135", name: "1135 {gem} (1015 Diamonds +120 Bonus)", price: 380000 },
        { id: "mlb-2195", name: "2195 {gem} (1860 Diamonds +335 Bonus)", price: 734500, auto: true, thb: 1049.84 },
        { id: "mlb-3688", name: "3688 {gem} (3099 Diamonds +589 Bonus)", price: 1223000, auto: true, thb: 1751.22 },
        { id: "mlb-5532", name: "5532 {gem} (4649 Diamonds +883 Bonus)", price: 1844000, auto: true, thb: 2641.77 },
        { id: "mlb-9288", name: "9288 {gem} (7740 Diamonds +1548 Bonus)", price: 3062000, auto: true, thb: 4389.82 }
      ]},
      { title: "เติมครั้งแรก (โบนัส x2)", items: [
        { id: "mlb-f55", name: "50+5 {gem} (เติมครั้งแรกรับโบนัส 50 ตามในเกม)", price: 22500, auto: true, thb: 28.13 },
        { id: "mlb-f165", name: "150+15 {gem} (เติมครั้งแรกรับโบนัส 150 ตามในเกม)", price: 61500, auto: true, thb: 84.38 },
        { id: "mlb-f275", name: "250+25 {gem} (เติมครั้งแรกรับโบนัส 250 ตามในเกม)", price: 97500, auto: true, thb: 135.84 },
        { id: "mlb-f565", name: "500+65 {gem} (เติมครั้งแรกรับโบนัส 500 ตามในเกม)", price: 197000, auto: true, thb: 278.9 }
      ]},
      { title: "แพ็กพิเศษ / รายสัปดาห์", items: [
        { id: "mlb-elite", name: "Weekly Elite Bundle", price: 22500, auto: true, thb: 28.13 },
        { id: "mlb-wp1", name: "Diamond Weekly Pass", price: 41000, auto: true, thb: 55.07 },
        { id: "mlb-wp2", name: "Diamond Weekly Pass x2", price: 75000 },
        { id: "mlb-wp3", name: "Diamond Weekly Pass x3", price: 112000 },
        { id: "mlb-epic", name: "Monthly Epic Bundle", price: 101500, auto: true, thb: 141.44 },
        { id: "mlb-miya", name: "Twilight Miya Pass", price: 205000, auto: true, thb: 290.55 }
      ]}
    ]
  },
  rov: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "คูปอง (Coupon)", items: [
        { id: "rov-11", name: "11 คูปอง", price: 10000, auto: true, thb: 10.05 },
        { id: "rov-24", name: "24 คูปอง", price: 17000, auto: true, thb: 20.64 },
        { id: "rov-60", name: "60 คูปอง", price: 38000, auto: true, thb: 50.27 },
        { id: "rov-110", name: "110 คูปอง", price: 65500, auto: true, thb: 89.74 },
        { id: "rov-185", name: "185 คูปอง", price: 107000, auto: true, thb: 149.75 },
        { id: "rov-256", name: "256 คูปอง", price: 149000, auto: true, thb: 210.07 },
        { id: "rov-295", name: "295 คูปอง", price: 170000, auto: true, thb: 239.7 },
        { id: "rov-306", name: "306 คูปอง", price: 176500, auto: true, thb: 249.23 },
        { id: "rov-370", name: "370 คูปอง", price: 211000, auto: true, thb: 298.97 },
        { id: "rov-504", name: "504 คูปอง", price: 288000, auto: true, thb: 409.03 },
        { id: "rov-555", name: "555 คูปอง", price: 316000, auto: true, thb: 449.25 },
        { id: "rov-620", name: "620 คูปอง", price: 350500, auto: true, thb: 498.99 },
        { id: "rov-704", name: "704 คูปอง", price: 400000, auto: true, thb: 569.89 },
        { id: "rov-915", name: "915 คูปอง", price: 517000, auto: true, thb: 738.16 },
        { id: "rov-1240", name: "1,240 คูปอง", price: 698500, auto: true, thb: 998.51 },
        { id: "rov-1860", name: "1,860 คูปอง", price: 1046500, auto: true, thb: 1498.02 },
        { id: "rov-2480", name: "2,480 คูปอง", price: 1395000, auto: true, thb: 1997.54 },
        { id: "rov-2850", name: "2,850 คูปอง", price: 1603000, auto: true, thb: 2295.98 },
        { id: "rov-3100", name: "3,100 คูปอง", price: 1742000, auto: true, thb: 2496 },
        { id: "rov-3720", name: "3,720 คูปอง", price: 2090500, auto: true, thb: 2995.52 },
        { id: "rov-4090", name: "4,090 คูปอง", price: 2299000, auto: true, thb: 3295.02 },
        { id: "rov-5020", name: "5,020 คูปอง", price: 2821000, auto: true, thb: 4044.29 },
        { id: "rov-6200", name: "6,200 คูปอง", price: 3482000, auto: true, thb: 4992.53 }
      ]}
    ]
  },
  magicchess: {
    idLabel: "UID (เลขไอดี เว้นวรรค 1 ครั้ง แล้วตามด้วยรหัสต่อท้าย เช่น 123456789012345 ab12c)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "เพชร (Diamonds)", items: [
        { id: "mc-5", name: "5 {gem}", price: 4500, auto: true, thb: 2.8 },
        { id: "mc-11", name: "11 {gem}", price: 7000, auto: true, thb: 5.93 },
        { id: "mc-22", name: "22 {gem}", price: 10500, auto: true, thb: 11.06 },
        { id: "mc-56", name: "56 {gem}", price: 22500, auto: true, thb: 28.1 },
        { id: "mc-112", name: "112 {gem}", price: 42000, auto: true, thb: 56.2 },
        { id: "mc-223", name: "223 {gem}", price: 77000, auto: true, thb: 106.46 },
        { id: "mc-336", name: "336 {gem}", price: 121000, auto: true, thb: 169.49 },
        { id: "mc-570", name: "570 {gem}", price: 195500, auto: true, thb: 276.85 },
        { id: "mc-1163", name: "1,163 {gem}", price: 388000, auto: true, thb: 552.86 },
        { id: "mc-2398", name: "2,398 {gem}", price: 774000, auto: true, thb: 1106.61 },
        { id: "mc-6042", name: "6,042 {gem}", price: 1902000, auto: true, thb: 2725.28 }
      ]},
      { title: "เติมครั้งแรก (รับได้ 1 ครั้งต่อบัญชี)", items: [
        { id: "mc-100f", name: "100 {gem} (สำหรับการซื้อครั้งแรก)", price: 22500, auto: true, thb: 28.1 },
        { id: "mc-300f", name: "300 {gem} (สำหรับการซื้อครั้งแรก)", price: 61500, auto: true, thb: 84.35 },
        { id: "mc-500f", name: "500 {gem} (สำหรับการซื้อครั้งแรก)", price: 100500, auto: true, thb: 140.54 },
        { id: "mc-1000f", name: "1,000 {gem} (สำหรับการซื้อครั้งแรก)", price: 198000, auto: true, thb: 280.29 }
      ]},
      { title: "แพ็กพิเศษ / รายสัปดาห์", items: [
        { id: "mc-wp", name: "Weekly Pass 65 บาท", price: 41500, auto: true, thb: 55.35 },
        { id: "mc-bfd", name: "Battle for Discounts 35 บาท", price: 23500, auto: true, thb: 29.79 },
        { id: "mc-lukas", name: "Lukas's Battle Bounty 35 บาท", price: 23500, auto: true, thb: 29.79 }
      ]}
    ]
  },
  valorant: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "VALORANT Points", items: [
        { id: "vl-475", name: "475 Points", price: 92000, auto: true, thb: 127.95 },
        { id: "vl-1000", name: "1,000 Points", price: 181000, auto: true, thb: 255.9 },
        { id: "vl-1475", name: "1,475 Points", price: 271500, auto: true, thb: 385.91 },
        { id: "vl-2050", name: "2,050 Points", price: 359500, auto: true, thb: 511.79 },
        { id: "vl-2525", name: "2,525 Points", price: 451000, auto: true, thb: 643.18 },
        { id: "vl-3050", name: "3,050 Points", price: 540500, auto: true, thb: 771.82 },
        { id: "vl-3650", name: "3,650 Points", price: 634000, auto: true, thb: 905.48 },
        { id: "vl-4100", name: "4,100 Points", price: 720000, auto: true, thb: 1029.09 },
        { id: "vl-4125", name: "4,125 Points", price: 727000, auto: true, thb: 1038.99 },
        { id: "vl-4650", name: "4,650 Points", price: 816500, auto: true, thb: 1167.62 },
        { id: "vl-5350", name: "5,350 Points", price: 908000, auto: true, thb: 1299.17 },
        { id: "vl-5825", name: "5,825 Points", price: 1002500, auto: true, thb: 1434.79 },
        { id: "vl-6350", name: "6,350 Points", price: 1092500, auto: true, thb: 1563.43 },
        { id: "vl-6825", name: "6,825 Points", price: 1182000, auto: true, thb: 1692.06 },
        { id: "vl-7150", name: "7,150 Points", price: 1258000, auto: true, thb: 1800.91 },
        { id: "vl-7400", name: "7,400 Points", price: 1271500, auto: true, thb: 1820.7 },
        { id: "vl-7875", name: "7,875 Points", price: 1361000, auto: true, thb: 1949.34 },
        { id: "vl-8200", name: "8,200 Points", price: 1437000, auto: true, thb: 2058.18 },
        { id: "vl-8400", name: "8,400 Points", price: 1451000, auto: true, thb: 2077.97 },
        { id: "vl-8750", name: "8,750 Points", price: 1533500, auto: true, thb: 2196.71 },
        { id: "vl-9000", name: "9,000 Points", price: 1547500, auto: true, thb: 2216.5 },
        { id: "vl-9475", name: "9,475 Points", price: 1637000, auto: true, thb: 2345.14 },
        { id: "vl-9800", name: "9,800 Points", price: 1713000, auto: true, thb: 2453.99 },
        { id: "vl-10000", name: "10,000 Points", price: 1726500, auto: true, thb: 2473.78 },
        { id: "vl-11000", name: "11,000 Points", price: 1813500, auto: true, thb: 2598.34 },
        { id: "vl-12000", name: "12,000 Points", price: 2002500, auto: true, thb: 2869.58 },
        { id: "vl-13050", name: "13,050 Points", price: 2182000, auto: true, thb: 3126.85 },
        { id: "vl-14650", name: "14,650 Points", price: 2457500, auto: true, thb: 3522.66 },
        { id: "vl-16350", name: "16,350 Points", price: 2733500, auto: true, thb: 3918.46 },
        { id: "vl-22000", name: "22,000 Points", price: 3644000, auto: true, thb: 5224.62 },
        { id: "vl-33000", name: "33,000 Points", price: 5464500, auto: true, thb: 7836.92 }
      ]}
    ]
  },
  heartopia: {
    idLabel: "UID (เลขไอดี เว้นวรรค 1 ครั้ง แล้วตามด้วยรหัสต่อท้าย เช่น 123456789012345 ab12c)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Heart Diamond", items: [
        { id: "ht-20", name: "20 Heart Diamond", price: 13500, auto: true, thb: 15.45 },
        { id: "ht-60", name: "60 Heart Diamond (แพ็ก 33 บาท)", price: 26500, auto: true, thb: 34.02 },
        { id: "ht-320", name: "320 Heart Diamond", price: 124500, auto: true, thb: 174.35 },
        { id: "ht-730", name: "730 Heart Diamond (แพ็ก 339 บาท)", price: 246500, auto: true, thb: 349.77 },
        { id: "ht-1370", name: "1,370 Heart Diamond (แพ็ก 639 บาท)", price: 462000, auto: true, thb: 659.32 },
        { id: "ht-2130", name: "2,130 Heart Diamond (แพ็ก 990 บาท)", price: 714500, auto: true, thb: 1021.52 },
        { id: "ht-3550", name: "3,550 Heart Diamond (แพ็ก 1,650 บาท)", price: 1189500, auto: true, thb: 1702.54 },
        { id: "ht-7050", name: "7,050 Heart Diamond (แพ็ก 3,190 บาท)", price: 2296500, auto: true, thb: 3291.58 }
      ]},
      { title: "สมาชิก GAMG", items: [
        { id: "ht-junior", name: "GAMG Junior Membership", price: 16500, auto: true, thb: 19.58 },
        { id: "ht-formal", name: "GAMG Formal Membership", price: 74000, auto: true, thb: 102.13 }
      ]}
    ]
  },
  codm: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "CP (COD Points)", items: [
        { id: "cod-48", name: "48 CP", price: 16500, auto: true, thb: 20.05 },
        { id: "cod-126", name: "126 CP", price: 37500, auto: true, thb: 50.11 },
        { id: "cod-227", name: "227 CP", price: 65500, auto: true, thb: 90.22 },
        { id: "cod-252", name: "252 CP", price: 72500, auto: true, thb: 100.27 },
        { id: "cod-378", name: "378 CP", price: 107500, auto: true, thb: 150.38 },
        { id: "cod-792", name: "792 CP", price: 212500, auto: true, thb: 300.82 },
        { id: "cod-1440", name: "1,440 CP", price: 352000, auto: true, thb: 501.37 },
        { id: "cod-3000", name: "3,000 CP", price: 701500, auto: true, thb: 1002.74 }
      ]}
    ]
  },
  wildrift: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "Wild Cores", items: [
        { id: "wr-425", name: "425 Cores", price: 108000, auto: true, thb: 150.81 },
        { id: "wr-1000", name: "1,000 Cores", price: 241000, auto: true, thb: 341.83 },
        { id: "wr-1850", name: "1,850 Cores", price: 423000, auto: true, thb: 603.23 },
        { id: "wr-3275", name: "3,275 Cores", price: 738500, auto: true, thb: 1055.65 },
        { id: "wr-4800", name: "4,800 Cores", price: 1053500, auto: true, thb: 1508.08 },
        { id: "wr-10000", name: "10,000 Cores", price: 2104500, auto: true, thb: 3016.16 }
      ]}
    ]
  },
  pubg: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "UC (Unknown Cash)", items: [
        { id: "pubg-60", name: "60 UC", price: 25500, auto: true, thb: 32.81 },
        { id: "pubg-325", name: "325 UC", price: 117000, auto: true, thb: 164.14 },
        { id: "pubg-660", name: "660 UC", price: 231500, auto: true, thb: 328.28 },
        { id: "pubg-1800", name: "1,800 UC", price: 574500, auto: true, thb: 820.71 },
        { id: "pubg-3850", name: "3,850 UC", price: 1146500, auto: true, thb: 1641.42 },
        { id: "pubg-8100", name: "8,100 UC", price: 2290500, auto: true, thb: 3282.85 }
      ]}
    ]
  },
  genshin: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Genesis Crystals (ใช้ในเกมหลัก แลกเป็น Primogems)", items: [
        { id: "gi-gc60", name: "60 Genesis Crystals", price: 26000, auto: true, thb: 33.34 },
        { id: "gi-gc330", name: "330 Genesis Crystals (300+30)", price: 121500, auto: true, thb: 170.49 },
        { id: "gi-gc1090", name: "1,090 Genesis Crystals (980+110)", price: 367000, auto: true, thb: 522.91 },
        { id: "gi-gc2240", name: "2,240 Genesis Crystals (1,980+260)", price: 733000, auto: true, thb: 1047.72 },
        { id: "gi-gc3880", name: "3,880 Genesis Crystals (3,280+600)", price: 1197500, auto: true, thb: 1714.45 },
        { id: "gi-gc8080", name: "8,080 Genesis Crystals (6,480+1,600)", price: 2458500, auto: true, thb: 3524.14 }
      ]},
      { title: "พรแห่งดวงจันทร์", items: [
        { id: "gi-welkin", name: "พรแห่งดวงจันทร์ (Blessing of the Welkin Moon)", price: 121500, auto: true, thb: 170.49 }
      ]},
      { title: "Chronal Nexus (ใช้ในโหมด Miliastra Wonderland เท่านั้น ไม่ใช่ Genesis Crystals)", items: [
        { id: "gi-cn60", name: "60 Chronal Nexus", price: 26000, auto: true, thb: 33.34 },
        { id: "gi-cn330", name: "330 Chronal Nexus (300+30)", price: 121500, auto: true, thb: 170.49 },
        { id: "gi-cn1090", name: "1,090 Chronal Nexus (980+110)", price: 367000, auto: true, thb: 522.91 },
        { id: "gi-cn2240", name: "2,240 Chronal Nexus (1,980+260)", price: 733000, auto: true, thb: 1047.72 },
        { id: "gi-cn3880", name: "3,880 Chronal Nexus (3,280+600)", price: 1197500, auto: true, thb: 1714.45 },
        { id: "gi-cn8080", name: "8,080 Chronal Nexus (6,480+1,600)", price: 2458500, auto: true, thb: 3524.14 }
      ]}
    ]
  },
  supersus: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "การ์ดและแพ็ก", items: [
        { id: "ss-weekly", name: "Weekly Card 36 บาท", price: 26000, auto: true, thb: 33.5 },
        { id: "ss-pass", name: "SUPER PASS 180 บาท", price: 119500, auto: true, thb: 167.63 },
        { id: "ss-bundle", name: "SUPER PASS BUNDLE 343 บาท", price: 225500, auto: true, thb: 319.39 },
        { id: "ss-monthly", name: "Monthly Card 361 บาท", price: 237000, auto: true, thb: 336.17 },
        { id: "ss-vip", name: "Super VIP Card 415 บาท", price: 272000, auto: true, thb: 386.49 }
      ]}
    ]
  },
  racingmaster: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    digits: true,
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "แพ็กพิเศษ / บัตร", items: [
        { id: "rm-starter", name: "แพ็กพิเศษสำหรับมือใหม่ 11 บาท", price: 10000, auto: true, thb: 10.69 },
        { id: "rm-weekly", name: "บัตรรายสัปดาห์ 33 บาท", price: 25000, auto: true, thb: 32.12 },
        { id: "rm-fund", name: "กองทุนพัฒนา 210 บาท", price: 145000, auto: true, thb: 204.46 },
        { id: "rm-season", name: "สัญญาซีซั่นพิเศษ 309 บาท", price: 212500, auto: true, thb: 300.82 }
      ]},
      { title: "Gems", items: [
        { id: "rm-221", name: "221 Gems", price: 70000, auto: true, thb: 96.36 },
        { id: "rm-368", name: "368 Gems", price: 113500, auto: true, thb: 158.69 },
        { id: "rm-735", name: "735 Gems", price: 226000, auto: true, thb: 320.29 },
        { id: "rm-1050", name: "1,050 Gems", price: 327500, auto: true, thb: 466.34 },
        { id: "rm-1470", name: "1,470 Gems", price: 456500, auto: true, thb: 651.33 },
        { id: "rm-2205", name: "2,205 Gems", price: 680500, auto: true, thb: 972.63 },
        { id: "rm-3570", name: "3,570 Gems", price: 1081500, auto: true, thb: 1548.08 },
        { id: "rm-6930", name: "6,930 Gems", price: 2099500, auto: true, thb: 3008.54 }
      ]}
    ]
  },
  haikyu: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Star Gems", items: [
        { id: "hk-60", name: "60 Star Gems", price: 26000, auto: true, thb: 33.39 },
        { id: "hk-300", name: "300 Star Gems", price: 119000, auto: true, thb: 167.11 },
        { id: "hk-980", name: "980 Star Gems", price: 352000, auto: true, thb: 501.42 },
        { id: "hk-1980", name: "1,980 Star Gems", price: 701500, auto: true, thb: 1002.85 },
        { id: "hk-3280", name: "3,280 Star Gems", price: 1167500, auto: true, thb: 1671.43 },
        { id: "hk-6480", name: "6,480 Star Gems", price: 2266000, auto: true, thb: 3247.39 }
      ]}
    ]
  },
  dragonnest: {
    idLabel: "UID (เลขไอดี เว้นวรรค 1 ครั้ง แล้วตามด้วยรหัสต่อท้าย เช่น 123456789012345 ab12c)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Gems", items: [
        { id: "dn-626", name: "626 Gems", price: 22000, auto: true, thb: 27.78 },
        { id: "dn-3130", name: "3,130 Gems", price: 108000, auto: true, thb: 150.81 },
        { id: "dn-6366", name: "6,366 Gems", price: 213000, auto: true, thb: 301.62 },
        { id: "dn-12800", name: "12,800 Gems", price: 417500, auto: true, thb: 595.29 },
        { id: "dn-19500", name: "19,500 Gems", price: 650000, auto: true, thb: 928.66 },
        { id: "dn-32900", name: "32,900 Gems", price: 1081500, auto: true, thb: 1547.76 },
        { id: "dn-66000", name: "66,000 Gems", price: 2160000, auto: true, thb: 3095.53 },
        { id: "dn-132000", name: "132,000 Gems", price: 4262000, auto: true, thb: 6111.68 },
        { id: "dn-198000", name: "198,000 Gems", price: 6308500, auto: true, thb: 9048.47 },
        { id: "dn-264000", name: "264,000 Gems", price: 8355500, auto: true, thb: 11985.25 },
        { id: "dn-330000", name: "330,000 Gems", price: 10236000, auto: true, thb: 14683.91 }
      ]}
    ]
  },
  fcmobile: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "FC Points", items: [
        { id: "fc-p40", name: "40 FC Points", price: 13000, auto: true, thb: 14.66 },
        { id: "fc-p100", name: "100 FC Points", price: 26500, auto: true, thb: 34.24 },
        { id: "fc-p520", name: "520 FC Points", price: 125000, auto: true, thb: 175.2 },
        { id: "fc-p1070", name: "1,070 FC Points", price: 241000, auto: true, thb: 341.62 },
        { id: "fc-p2200", name: "2,200 FC Points", price: 500000, auto: true, thb: 713.61 },
        { id: "fc-p5750", name: "5,750 FC Points", price: 1230500, auto: true, thb: 1762.07 },
        { id: "fc-p12000", name: "12,000 FC Points", price: 2527000, auto: true, thb: 3622.03 }
      ]},
      { title: "FC Silver", items: [
        { id: "fc-s39", name: "39 FC Silver", price: 13000, auto: true, thb: 14.66 },
        { id: "fc-s99", name: "99 FC Silver", price: 26500, auto: true, thb: 34.24 },
        { id: "fc-s499", name: "499 FC Silver", price: 125000, auto: true, thb: 175.2 },
        { id: "fc-s999", name: "999 FC Silver", price: 241000, auto: true, thb: 341.62 },
        { id: "fc-s1999", name: "1,999 FC Silver", price: 500000, auto: true, thb: 713.61 },
        { id: "fc-s4999", name: "4,999 FC Silver", price: 1230500, auto: true, thb: 1762.07 },
        { id: "fc-s9999", name: "9,999 FC Silver", price: 2527000, auto: true, thb: 3622.03 }
      ]}
    ]
  },
  xhero: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Tokens", items: [
        { id: "xh-50", name: "50 Tokens (+โบนัส 2 = 52)", price: 115500, auto: true, thb: 161.5 },
        { id: "xh-100", name: "100 Tokens (+โบนัส 4 = 104)", price: 228000, auto: true, thb: 323.05 },
        { id: "xh-150", name: "150 Tokens (+โบนัส 6 = 156)", price: 340500, auto: true, thb: 484.54 },
        { id: "xh-200", name: "200 Tokens (+โบนัส 8 = 208)", price: 453000, auto: true, thb: 646.09 },
        { id: "xh-250", name: "250 Tokens (+โบนัส 10 = 260)", price: 565500, auto: true, thb: 807.59 },
        { id: "xh-500", name: "500 Tokens (+โบนัส 20 = 520)", price: 1128500, auto: true, thb: 1615.23 },
        { id: "xh-1000", name: "1,000 Tokens (+โบนัส 40 = 1,040)", price: 2254000, auto: true, thb: 3230.46 },
        { id: "xh-2000", name: "2,000 Tokens (+โบนัส 80 = 2,080)", price: 4505500, auto: true, thb: 6460.92 },
        { id: "xh-4000", name: "4,000 Tokens (+โบนัส 160 = 4,160)", price: 9008000, auto: true, thb: 12921.84 }
      ]}
    ]
  },
  mu3: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "เพชรศักดิ์สิทธิ์", items: [
        { id: "mu-350", name: "350 เพชรศักดิ์สิทธิ์", price: 109000, auto: true, thb: 152.45 },
        { id: "mu-1050", name: "1,050 เพชรศักดิ์สิทธิ์", price: 328500, auto: true, thb: 467.66 },
        { id: "mu-2100", name: "2,100 เพชรศักดิ์สิทธิ์", price: 656000, auto: true, thb: 937.12 },
        { id: "mu-3500", name: "3,500 เพชรศักดิ์สิทธิ์", price: 1071500, auto: true, thb: 1533.48 },
        { id: "mu-7000", name: "7,000 เพชรศักดิ์สิทธิ์", price: 2199500, auto: true, thb: 3152.15 },
        { id: "mu-10500", name: "10,500 เพชรศักดิ์สิทธิ์", price: 3268000, auto: true, thb: 4685.62 },
        { id: "mu-14000", name: "14,000 เพชรศักดิ์สิทธิ์", price: 4277500, auto: true, thb: 6133.91 },
        { id: "mu-21000", name: "21,000 เพชรศักดิ์สิทธิ์", price: 6474000, auto: true, thb: 9286.05 }
      ]}
    ]
  },
  dragonraja: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Coupons", items: [
        { id: "dr-66", name: "66 Coupons", price: 21000, auto: true, thb: 26.35 },
        { id: "dr-264", name: "264 Coupons", price: 75000, auto: true, thb: 103.87 },
        { id: "dr-if1", name: "Investment Fund", price: 270000, auto: true, thb: 383.53 },
        { id: "dr-1098", name: "1,098 Coupons", price: 274500, auto: true, thb: 389.88 },
        { id: "dr-ifi1", name: "Investment Fund II", price: 359000, auto: true, thb: 511.37 },
        { id: "dr-2246", name: "2,246 Coupons", price: 545500, auto: true, thb: 779.01 },
        { id: "dr-3768", name: "3,768 Coupons", price: 907500, auto: true, thb: 1298.38 },
        { id: "dr-7546", name: "7,546 Coupons", price: 1812500, auto: true, thb: 2596.8 },
        { id: "dr-15092", name: "15,092 Coupons", price: 3622000, auto: true, thb: 5193.61 }
      ]}
    ]
  },
  lor: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "Coins", items: [
        { id: "lr-475", name: "475 Coins", price: 108000, auto: true, thb: 150.81 },
        { id: "lr-1000", name: "1,000 Coins", price: 213000, auto: true, thb: 301.62 },
        { id: "lr-2050", name: "2,050 Coins", price: 423000, auto: true, thb: 603.23 },
        { id: "lr-3650", name: "3,650 Coins", price: 738500, auto: true, thb: 1055.65 },
        { id: "lr-5350", name: "5,350 Coins", price: 1018500, auto: true, thb: 1457.81 },
        { id: "lr-11000", name: "11,000 Coins", price: 2034500, auto: true, thb: 2915.62 }
      ]}
    ]
  },
  sausage: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Candies", items: [
        { id: "sm-61", name: "61 Candies", price: 24000, auto: true, thb: 30.53 },
        { id: "sm-318", name: "318 Candies", price: 111500, auto: true, thb: 156.26 },
        { id: "sm-686", name: "686 Candies", price: 215000, auto: true, thb: 304.68 },
        { id: "sm-1378", name: "1,378 Candies", price: 446500, auto: true, thb: 636.46 },
        { id: "sm-2118", name: "2,118 Candies", price: 672000, auto: true, thb: 960.41 },
        { id: "sm-3548", name: "3,548 Candies", price: 1098000, auto: true, thb: 1571.58 },
        { id: "sm-7108", name: "7,108 Candies", price: 2254000, auto: true, thb: 3230.46 }
      ]}
    ]
  },
  diablo: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Eternal Orbs", items: [
        { id: "db-60", name: "60 Eternal Orbs", price: 25000, auto: true, thb: 31.7 },
        { id: "db-320", name: "320 Eternal Orbs", price: 114000, auto: true, thb: 159.91 },
        { id: "db-650", name: "650 Eternal Orbs", price: 226000, auto: true, thb: 320.14 },
        { id: "db-1650", name: "1,650 Eternal Orbs", price: 561000, auto: true, thb: 800.87 },
        { id: "db-3450", name: "3,450 Eternal Orbs", price: 1119500, auto: true, thb: 1602.11 },
        { id: "db-7200", name: "7,200 Eternal Orbs", price: 2197000, auto: true, thb: 3148.44 }
      ]}
    ]
  },
  tft: {
    idLabel: "Riot ID (ชื่อ#แท็ก)",
    warn: "{warn} กรอก Riot ID ให้ครบทั้งชื่อและแท็ก เช่น Name#TH1 ตรวจสอบตัวพิมพ์ใหญ่เล็กให้ตรงกับในเกม หากกรอกผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้",
    groups: [
      { title: "TFT Coins", items: [
        { id: "tf-575", name: "575 TFT Coins", price: 94000, auto: true, thb: 130.7 },
        { id: "tf-1380", name: "1,380 TFT Coins", price: 206000, auto: true, thb: 291.56 },
        { id: "tf-2800", name: "2,800 TFT Coins", price: 395000, auto: true, thb: 563.02 },
        { id: "tf-4500", name: "4,500 TFT Coins", price: 626500, auto: true, thb: 894.79 },
        { id: "tf-6500", name: "6,500 TFT Coins", price: 878500, auto: true, thb: 1256.73 },
        { id: "tf-13500", name: "13,500 TFT Coins", price: 1789500, auto: true, thb: 2563.73 }
      ]}
    ]
  },
  zepeto: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "ZEMS", items: [
        { id: "zm7", name: "7 ZEMS", price: 11000, auto: true, thb: 11.85 },
        { id: "zm14", name: "14 ZEMS", price: 19500, auto: true, thb: 23.71 },
        { id: "zm28", name: "28 ZEMS", price: 35000, auto: true, thb: 46.19 },
        { id: "zm58", name: "58 ZEMS", price: 67000, auto: true, thb: 91.86 },
        { id: "zm128", name: "128 ZEMS", price: 142500, auto: true, thb: 200.87 },
        { id: "zm323", name: "323 ZEMS", price: 355500, auto: true, thb: 506.08 },
        { id: "zm1000", name: "1000 ZEMS", price: 1058500, auto: true, thb: 1514.8 }
      ]},
      { title: "COINS", items: [
        { id: "zc4680", name: "4,680 COINS", price: 19500, auto: true, thb: 23.71 },
        { id: "zc9600", name: "9,600 COINS", price: 35000, auto: true, thb: 46.19 },
        { id: "zc25200", name: "25,200 COINS", price: 83000, auto: true, thb: 114.93 },
        { id: "zc40700", name: "40,700 COINS", price: 131000, auto: true, thb: 183.72 },
        { id: "zc110000", name: "110,000 COINS", price: 343500, auto: true, thb: 488.93 },
        { id: "zc300000", name: "300,000 COINS", price: 913000, auto: true, thb: 1306.15 }
      ]}
    ]
  },
  undawn: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "RC", items: [
        { id: "ud55", name: "55 RC", price: 16500, auto: true, thb: 20.05 },
        { id: "ud138", name: "138 RC", price: 37500, auto: true, thb: 50.11 },
        { id: "ud253", name: "253 RC", price: 65500, auto: true, thb: 90.22 },
        { id: "ud440", name: "440 RC", price: 107500, auto: true, thb: 150.38 },
        { id: "ud880", name: "880 RC", price: 212500, auto: true, thb: 300.82 },
        { id: "ud1485", name: "1,485 RC", price: 352000, auto: true, thb: 501.37 },
        { id: "ud2970", name: "2,970 RC", price: 701500, auto: true, thb: 1002.74 },
        { id: "ud4510", name: "4,510 RC", price: 1051000, auto: true, thb: 1504.11 },
        { id: "ud6050", name: "6,050 RC", price: 1400500, auto: true, thb: 2005.48 },
        { id: "ud9218", name: "9,218 RC", price: 2099000, auto: true, thb: 3008.22 },
        { id: "ud15642", name: "15,642 RC", price: 3497000, auto: true, thb: 5013.7 }
      ]},
      { title: "คูปอง / กองทุน / แพ็กพิเศษ", items: [
        { id: "udw79", name: "คูปองเสบียงรายสัปดาห์ 79 บาท", price: 58000, auto: true, thb: 79.21 },
        { id: "udm129", name: "คูปองเสบียงรายเดือน 129 บาท", price: 93000, auto: true, thb: 129.32 },
        { id: "udp239", name: "แพ็กเตรียมรบ 239 บาท", price: 170000, auto: true, thb: 239.65 },
        { id: "udg269", name: "กองทุนเติบโต 269 บาท", price: 190500, auto: true, thb: 269.71 },
        { id: "ude349", name: "กองทุนอีลีต 349 บาท", price: 246500, auto: true, thb: 349.93 },
        { id: "udag379", name: "Advanced Glory Pass 379 บาท", price: 267500, auto: true, thb: 380.04 },
        { id: "udace379", name: "Ace Fund 379 บาท", price: 267500, auto: true, thb: 380.04 }
      ]}
    ]
  },
  afkjourney: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Dragon Crystals", items: [
        { id: "af21", name: "21 Dragon Crystals", price: 24500, auto: true, thb: 30.9 },
        { id: "af126", name: "126 Dragon Crystals", price: 113000, auto: true, thb: 158.16 },
        { id: "af588", name: "588 Dragon Crystals", price: 451500, auto: true, thb: 644.19 },
        { id: "af1554", name: "1,554 Dragon Crystals", price: 1111500, auto: true, thb: 1590.62 },
        { id: "af3150", name: "3,150 Dragon Crystals", price: 2281500, auto: true, thb: 3269.62 }
      ]},
      { title: "แพ็กพิเศษ", items: [
        { id: "afc179", name: "Esperia Monthly - Classic Gazette 179 บาท", price: 113000, auto: true, thb: 158.16 },
        { id: "afp549", name: "Esperia Monthly - Premium Gazette 549 บาท", price: 341000, auto: true, thb: 485.12 },
        { id: "afg1100", name: "Growth Bundle 1,100 บาท", price: 680000, auto: true, thb: 972.05 }
      ]}
    ]
  },
  ldspace: {
    idLabel: "UID (เลขไอดีผู้เล่น)",
    warn: "{warn} เกมนี้ตรวจสอบชื่อในเกมไม่ได้ หากกรอก UID ผิด เครดิตจะเข้าบัญชีอื่นและอาจขอคืนเงินไม่ได้ กรุณาตรวจสอบให้แน่ใจก่อนชำระ",
    groups: [
      { title: "Crystals", items: [
        { id: "ld300", name: "300 Crystals+30 Diamonds", price: 112000, auto: true, thb: 156.89 },
        { id: "ld3280", name: "3280 Crystals+720 Diamonds", price: 1096000, auto: true, thb: 1568.98 },
        { id: "ld6480", name: "6480 Crystals+1600 Diamonds", price: 2195000, auto: true, thb: 3145.85 }
      ]},
      { title: "แพ็กพิเศษ", items: [
        { id: "ldau199", name: "Aurum Pass 30 วัน 199 บาท", price: 112000, auto: true, thb: 156.89 },
        { id: "ldcp699", name: "Companionship Pack 699 บาท", price: 387000, auto: true, thb: 551.11 }
      ]}
    ]
  },
  throwfood: {
    intro: "เกม Roblox: Throw Food For Animals",
    empty: "เร็วๆ นี้ กำลังเตรียมสินค้า",
    groups: [{ title: "สินค้า", items: [] }]
  },
  animepixel: {
    intro: "ไอดีเกม Roblox: Anime Pixel Legends เลือกไอดีที่ต้องการ แล้วกดซื้อสินค้า ระบบจะส่งชื่อผู้ใช้และรหัสผ่านให้ทันที ดูย้อนหลังได้ในหน้าประวัติ",
    empty: "ตอนนี้ยังไม่มีรายการ กลับมาดูใหม่เร็วๆ นี้",
    groups: [
      { title: "ไอดี Anime Pixel Legends", items: [
        { id: "acc-apl-01", name: "ไก่ VIP", img: "p01", det: ["VIP", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 60000, stock: 0, cr: 69 },
        { id: "acc-apl-02", name: "ไก่ Soul King", img: "p02", det: ["Soul King", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 113000, stock: 0, cr: 139 },
        { id: "acc-apl-03", name: "ไก่ Crimson Lioness", img: "p03", det: ["Crimson Lioness", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 30000, stock: 0, cr: 29 },
        { id: "acc-apl-04", name: "ไก่เพชร 3M+", img: "p04", det: ["ดาเมจทีม 80k+", "เพชร 3M+", "LV.50+", "มีตัวพร้อมเล่น", "สุ่มของในเกมเพิ่ม"], price: 83000, stock: 0, cr: 99 },
        { id: "acc-apl-05", name: "ไก่เพชร 6M+", img: "p04", det: ["ดาเมจทีม 80k+", "เพชร 6M+", "LV.50+", "มีตัวพร้อมเล่น", "สุ่มของในเกมเพิ่ม"], price: 121000, stock: 0, cr: 149 },
        { id: "acc-apl-06", name: "ไก่เพชร 4M-5.5M", img: "p04", det: ["ดาเมจทีม 80k+", "เพชร 4M-5.5M", "LV.50+", "มีตัวพร้อมเล่น", "สุ่มของในเกมเพิ่ม"], price: 106000, stock: 0, cr: 129 },
        { id: "acc-apl-07", name: "ไก่ Wish Dragon", img: "p05", det: ["Wish Dragon", "สินค้าเป็นพรีออเดอร์", "ไวสุด 1 - 3 วัน"], price: 273000, stock: 0, cr: 349 },
        { id: "acc-apl-08", name: "ไก่ 2x Drops", img: "p06", det: ["2x Drops", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 75000, stock: 0, cr: 89 },
        { id: "acc-apl-09", name: "ไก่ Skip Summon Animation", img: "p07", det: ["Skip Summon Animation", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 37000, stock: 0, cr: 39 },
        { id: "acc-apl-10", name: "ไก่ 3x Speed", img: "p08", det: ["3x Speed", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-11", name: "ไก่ค้อน (ขวานมังกรแดง)", img: "p09", det: ["ค้อน (ขวานมังกรแดง +5 A 77%)", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 235000, stock: 0, cr: 299 },
        { id: "acc-apl-12", name: "ไก่ Contract Queen", img: "p10", det: ["Contract Queen", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 113000, stock: 0, cr: 139 },
        { id: "acc-apl-13", name: "ไก่ Number One Hero", img: "p11", det: ["Number One Hero", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 37000, stock: 0, cr: 39 },
        { id: "acc-apl-14", name: "ไก่ Final Moon Fang", img: "p12", det: ["Final Moon Fang", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 37000, stock: 0, cr: 39 },
        { id: "acc-apl-15", name: "ไก่เพชร 1M+", img: "p04", det: ["ดาเมจทีม 80k+", "เพชร 1M-1.5M", "LV.50+", "มีตัวพร้อมเล่น", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-16", name: "ไก่ Gun Devil's Maw", img: "p13", det: ["Gun Devil's Maw", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-17", name: "ไก่ Fused Devil Scythe", img: "p14", det: ["Fused Devil Scythe", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-18", name: "ไก่ Staff of Seven Jewels", img: "p15", det: ["Staff of Seven Jewels", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-19", name: "ไก่ TEN TAILS", img: "p16", det: ["TEN TAILS", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 45000, stock: 0, cr: 49 },
        { id: "acc-apl-20", name: "ไก่ Cursed Queen", img: "p17", det: ["Cursed Queen", "LV.25+", "สุ่มของในเกมเพิ่ม"], price: 37000, stock: 0, cr: 39 }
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
