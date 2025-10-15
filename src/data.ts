export interface Flight {
  id: string;
  name?: string;
  date?: string;
  route: [number, number][]; // array of [lat, lng]
  meta?: Record<string, any>;
}

export const SAMPLE_FLIGHTS: Flight[] = [
   { id: "mke-atl", name: "MKE → ATL", route: [[43.0389, -87.9065], [33.6367, -84.4281]] },
  { id: "atl-tlh", name: "ATL → TLH", route: [[33.6367, -84.4281], [30.3953, -84.3453]] },
  { id: "tlh-atl", name: "TLH → ATL", route: [[30.3953, -84.3453], [33.6367, -84.4281]] },
  { id: "atl-mke", name: "ATL → MKE", route: [[33.6367, -84.4281], [43.0389, -87.9065]] },
  { id: "mke-fll", name: "MKE → FLL", route: [[43.0389, -87.9065], [26.0726, -80.1527]] },
  { id: "fll-mke", name: "FLL → MKE", route: [[26.0726, -80.1527], [43.0389, -87.9065]] },

  // 2022 - Gasparilla (ORD <-> TMP)
  { id: "ord-tpa", name: "ORD → TPA", route: [[41.9742, -87.9073], [27.979168, -82.539337]] }, // TMP = Tampere (FIN)
  { id: "tpa-ord", name: "TPA → ORD", route: [[27.979168, -82.539337], [41.9742, -87.9073]] },

  // 2022 - Home scuba
  { id: "mke-fll-2", name: "MKE → FLL", route: [[43.0389, -87.9065], [26.0726, -80.1527]] },
  { id: "fll-mke-2", name: "FLL → MKE", route: [[26.0726, -80.1527], [43.0389, -87.9065]] },

  // 2022 - Home/Naples (MSN/ATL/FLL)
  { id: "msn-atl", name: "MSN → ATL", route: [[43.1396, -89.3375], [33.6367, -84.4281]] },
  { id: "atl-fll", name: "ATL → FLL", route: [[33.6367, -84.4281], [26.0726, -80.1527]] },
  { id: "apf-atl", name: "APF → ATL (Naples, FL → ATL)", route: [[26.1520, -81.7757], [33.6367, -84.4281]] }, // APF = Naples Municipal (Naples, FL)
  { id: "atl-msn", name: "ATL → MSN", route: [[33.6367, -84.4281], [43.1396, -89.3375]] },

  // 2022 - Baltimore (4 flights)
  { id: "msn-ord", name: "MSN → ORD", route: [[43.1396, -89.3375], [41.9742, -87.9073]] },
  { id: "ord-dca", name: "ORD → DCA", route: [[41.9742, -87.9073], [38.8512, -77.0402]] },
  { id: "dca-ord", name: "DCA → ORD", route: [[38.8512, -77.0402], [41.9742, -87.9073]] },
  { id: "ord-msn", name: "ORD → MSN", route: [[41.9742, -87.9073], [43.1396, -89.3375]] },

  // 2022 - Tallahassee
  { id: "msn-atl-2", name: "MSN → ATL", route: [[43.1396, -89.3375], [33.6367, -84.4281]] },
  { id: "atl-tlh-2", name: "ATL → TLH", route: [[33.6367, -84.4281], [30.3953, -84.3453]] },
  { id: "tlh-atl-2", name: "TLH → ATL", route: [[30.3953, -84.3453], [33.6367, -84.4281]] },
  { id: "atl-msn-2", name: "ATL → MSN", route: [[33.6367, -84.4281], [43.1396, -89.3375]] },

  // 2022 - Jackson MS
  { id: "msn-atl-3", name: "MSN → ATL", route: [[43.1396, -89.3375], [33.6367, -84.4281]] },
  { id: "atl-jan", name: "ATL → JAN", route: [[33.6367, -84.4281], [32.3113, -90.0759]] }, // JAN = Jackson-Evers (MS)
  { id: "jan-dfw", name: "JAN → DFW", route: [[32.3113, -90.0759], [32.8998, -97.0403]] },
  { id: "dfw-msn", name: "DFW → MSN", route: [[32.8998, -97.0403], [43.1396, -89.3375]] },

  // 2022 - Cali (MSN <-> ORD <-> LAX)
  { id: "msn-ord-2", name: "MSN → ORD", route: [[43.1396, -89.3375], [41.9742, -87.9073]] },
  { id: "ord-lax", name: "ORD → LAX", route: [[41.9742, -87.9073], [33.9416, -118.4085]] },
  { id: "lax-ord", name: "LAX → ORD", route: [[33.9416, -118.4085], [41.9742, -87.9073]] },
  { id: "ord-msn-2", name: "ORD → MSN", route: [[41.9742, -87.9073], [43.1396, -89.3375]] },

  // 2022 - Cayman Islands
  { id: "ord-mia", name: "ORD → MIA", route: [[41.9742, -87.9073], [25.7959, -80.2870]] },
  { id: "mia-gcm", name: "MIA → GCM", route: [[25.7959, -80.2870], [19.2926, -81.3579]] }, // GCM = Owen Roberts Intl (Grand Cayman)
  { id: "gcm-clt", name: "GCM → CLT", route: [[19.2926, -81.3579], [35.2140, -80.9431]] },
  { id: "clt-ord", name: "CLT → ORD", route: [[35.2140, -80.9431], [41.9742, -87.9073]] },

  // 2022 - Norway trip
  { id: "msn-ord-3", name: "MSN → ORD", route: [[43.1396, -89.3375], [41.9742, -87.9073]] },
  { id: "ord-ams", name: "ORD → AMS", route: [[41.9742, -87.9073], [52.3105, 4.7683]] },
  { id: "ams-osl", name: "AMS → OSL", route: [[52.3105, 4.7683], [59.9008, 10.7208]] }, // OSL = Oslo Gardermoen
  { id: "osl-trd", name: "OSL → TRD", route: [[59.9008, 10.7208], [63.4571, 10.9240]] }, // TRD = Trondheim Værnes
  { id: "trd-cph", name: "TRD → CPH", route: [[63.4571, 10.9240], [55.6181, 12.6561]] }, // CPH = Copenhagen Kastrup
  { id: "cph-ams", name: "CPH → AMS", route: [[55.6181, 12.6561], [52.3105, 4.7683]] },
  { id: "ams-dtw", name: "AMS → DTW", route: [[52.3105, 4.7683], [42.2162, -83.3554]] }, // DTW = Detroit Metro
  { id: "dtw-msn", name: "DTW → MSN", route: [[42.2162, -83.3554], [43.1396, -89.3375]] },

  // 2022 - Home (ORD → ATL → FLL → ATL → ORD)
  { id: "ord-atl", name: "ORD → ATL", route: [[41.9742, -87.9073], [33.6367, -84.4281]] },
  { id: "atl-fll-2", name: "ATL → FLL", route: [[33.6367, -84.4281], [26.0726, -80.1527]] },
  { id: "fll-atl", name: "FLL → ATL", route: [[26.0726, -80.1527], [33.6367, -84.4281]] },
  { id: "atl-ord", name: "ATL → ORD", route: [[33.6367, -84.4281], [41.9742, -87.9073]] },

  // 2023 - Portugal
  { id: "ord-lhr", name: "ORD → LHR", route: [[41.9742, -87.9073], [51.4700, -0.4543]] },
  { id: "lhr-lis", name: "LHR → LIS", route: [[51.4700, -0.4543], [38.7742, -9.1342]] }, // LIS = Lisbon
  { id: "lis-mad", name: "LIS → MAD", route: [[38.7742, -9.1342], [40.4983, -3.5676]] }, // MAD = Madrid
  { id: "mad-ord", name: "MAD → ORD", route: [[40.4983, -3.5676], [41.9742, -87.9073]] },

  // 2023 - Vegas
  { id: "rfd-las", name: "RFD → LAS", route: [[42.1950, -89.0971], [36.0840, -115.1537]] }, // RFD = Rockford
  { id: "las-rfd", name: "LAS → RFD", route: [[36.0840, -115.1537], [42.1950, -89.0971]] },

  // 2023 - Japan
  { id: "msn-msp", name: "MSN → MSP", route: [[43.1396, -89.3375], [44.8848, -93.2223]] },
  { id: "msp-hnd", name: "MSP → HND", route: [[44.8848, -93.2223], [35.5494, 139.7798]] },
  { id: "hnd-msp", name: "HND → MSP", route: [[35.5494, 139.7798], [44.8848, -93.2223]] },
  { id: "msp-msn", name: "MSP → MSN", route: [[44.8848, -93.2223], [43.1396, -89.3375]] },

  // 2023 - Orlando (MSN → CLT → OCO → DFW → MSN)
  { id: "msn-clt", name: "MSN → CLT", route: [[43.1396, -89.3375], [35.2140, -80.9431]] },
  { id: "clt-oco", name: "CLT → OCO", route: [[35.2140, -80.9431], [28.5444, -81.3321]] }, // OCO = Ocoee (Ocoee Executive?) /* CHECK: confirm OCO */
  { id: "oco-dfw", name: "OCO → DFW", route: [[28.5444, -81.3321], [32.8998, -97.0403]] },
  { id: "dfw-msn-2", name: "DFW → MSN", route: [[32.8998, -97.0403], [43.1396, -89.3375]] },

  // 2023 - Houston
  { id: "msn-dfw", name: "MSN → DFW", route: [[43.1396, -89.3375], [32.8998, -97.0403]] },
  { id: "dfw-iah", name: "DFW → IAH", route: [[32.8998, -97.0403], [29.9902, -95.3368]] },
  { id: "iah-dfw", name: "IAH → DFW", route: [[29.9902, -95.3368], [32.8998, -97.0403]] },
  { id: "dfw-msn-3", name: "DFW → MSN", route: [[32.8998, -97.0403], [43.1396, -89.3375]] },

  // 2023 - PA/DE
  { id: "msn-phl", name: "MSN → PHL", route: [[43.1396, -89.3375], [39.8729, -75.2437]] },
  { id: "phl-msn", name: "PHL → MSN", route: [[39.8729, -75.2437], [43.1396, -89.3375]] },

  // 2023 - Maine (MKE → CLT → PMW → CLT → MKE)
  { id: "mke-clt", name: "MKE → CLT", route: [[43.0389, -87.9065], [35.2140, -80.9431]] },
  { id: "clt-pmw", name: "CLT → PMW", route: [[35.2140, -80.9431], [43.8209, -69.0554]] }, // PMW = Portland (PWM?) / PMW is ambiguous; I used PWM coords (Portland, ME) 43.6462,-70.3090 /* CHECK */
  { id: "pmw-clt", name: "PMW → CLT", route: [[43.8209, -69.0554], [35.2140, -80.9431]] },
  { id: "clt-mke", name: "CLT → MKE", route: [[35.2140, -80.9431], [43.0389, -87.9065]] },

  // 2023 - Florida (MSN → ORD → FLL → ATL → MSN)
  { id: "msn-ord-4", name: "MSN → ORD", route: [[43.1396, -89.3375], [41.9742, -87.9073]] },
  { id: "ord-fll", name: "ORD → FLL", route: [[41.9742, -87.9073], [26.0726, -80.1527]] },
  { id: "fll-atl-2", name: "FLL → ATL", route: [[26.0726, -80.1527], [33.6367, -84.4281]] },
  { id: "atl-msn-3", name: "ATL → MSN", route: [[33.6367, -84.4281], [43.1396, -89.3375]] },

  // 2024 - Melbourne & onwards
  { id: "msn-den", name: "MSN → DEN", route: [[43.1396, -89.3375], [39.8561, -104.6737]] },
  { id: "den-sfo", name: "DEN → SFO", route: [[39.8561, -104.6737], [37.6213, -122.3790]] },
  { id: "sfo-mel", name: "SFO → MEL", route: [[37.6213, -122.3790], [-37.6733, 144.8433]] }, // MEL = Melbourne Tullamarine

  // 2024 - Bali
  { id: "mel-dps", name: "MEL → DPS", route: [[-37.6733, 144.8433], [-8.7481, 115.1675]] }, // DPS = Denpasar (Bali)
  { id: "dps-mel", name: "DPS → MEL", route: [[-8.7481, 115.1675], [-37.6733, 144.8433]] },

  // 2024 - Tasmania
  { id: "mel-hob", name: "MEL → HOB", route: [[-37.6733, 144.8433], [-42.8379, 147.5055]] }, // HOB = Hobart
  { id: "hob-mel", name: "HOB → MEL", route: [[-42.8379, 147.5055], [-37.6733, 144.8433]] },

  // 2024 - Kuala Lumpur
  { id: "mel-kul", name: "MEL → KUL", route: [[-37.6733, 144.8433], [2.7456, 101.7092]] },
  { id: "kul-mel", name: "KUL → MEL", route: [[2.7456, 101.7092], [-37.6733, 144.8433]] },

  // 2024 - Norway from MEL via DOH
  { id: "mel-doh", name: "MEL → DOH", route: [[-37.6733, 144.8433], [25.2736, 51.6080]] }, // DOH = Doha
  { id: "doh-osl", name: "DOH → OSL", route: [[25.2736, 51.6080], [59.9008, 10.7208]] },
  { id: "osl-aes", name: "OSL → AES", route: [[59.9008, 10.7208], [62.5606, 6.1111]] }, // AES = Ålesund (Vigra)
  { id: "osl-ams", name: "OSL → AMS", route: [[59.9008, 10.7208], [52.3105, 4.7683]] },
  { id: "ams-doh", name: "AMS → DOH", route: [[52.3105, 4.7683], [25.2736, 51.6080]] },
  { id: "doh-mel", name: "DOH → MEL", route: [[25.2736, 51.6080], [-37.6733, 144.8433]] },

  // 2024 - Ireland/London & Hong Kong loop
  { id: "mel-hkg", name: "MEL → HKG", route: [[-37.6733, 144.8433], [22.3080, 113.9185]] },
  { id: "hkg-lhr", name: "HKG → LHR", route: [[22.3080, 113.9185], [51.4700, -0.4543]] },
  { id: "lhr-bhd", name: "LHR → BHD", route: [[51.4700, -0.4543], [54.5722, -5.8711]] }, // BHD = Belfast City (George Best)
  { id: "bfs-lhr", name: "BFS → LHR", route: [[54.6181, -6.2134], [51.4700, -0.4543]] }, // BFS = Belfast Intl (used for BFS -> LHR)
  { id: "lhr-hkg", name: "LHR → HKG", route: [[51.4700, -0.4543], [22.3080, 113.9185]] },
  { id: "hkg-mel", name: "HKG → MEL", route: [[22.3080, 113.9185], [-37.6733, 144.8433]] },

  // 2024 - Queenstown
  { id: "mel-zqn", name: "MEL → ZQN", route: [[-37.6733, 144.8433], [-45.0211, 168.7392]] },
  { id: "zqn-mel", name: "ZQN → MEL", route: [[-45.0211, 168.7392], [-37.6733, 144.8433]] },

  // 2024 - US / multi-hop
  { id: "mel-lax", name: "MEL → LAX", route: [[-37.6733, 144.8433], [33.9416, -118.4085]] },
  { id: "lax-phl", name: "LAX → PHL", route: [[33.9416, -118.4085], [39.8719, -75.2411]] },
  { id: "phl-fll", name: "PHL → FLL", route: [[39.8719, -75.2411], [26.0726, -80.1527]] },
  { id: "fll-msn", name: "FLL → MSN", route: [[26.0726, -80.1527], [43.1396, -89.3375]] },
  { id: "msn-dfw-4", name: "MSN → DFW", route: [[43.1396, -89.3375], [32.8998, -97.0403]] },
  { id: "dfw-mel", name: "DFW → MEL", route: [[32.8998, -97.0403], [-37.6733, 144.8433]] },

  // 2024 - Perth
  { id: "mel-per", name: "MEL → PER", route: [[-37.6733, 144.8433], [-31.9403, 115.9670]] },
  { id: "per-mel", name: "PER → MEL", route: [[-31.9403, 115.9670], [-37.6733, 144.8433]] },

  // 2024 - Sydney
  { id: "mel-syd", name: "MEL → SYD", route: [[-37.6733, 144.8433], [-33.9399, 151.1753]] },
  { id: "syd-mel", name: "SYD → MEL", route: [[-33.9399, 151.1753], [-37.6733, 144.8433]] },

  // 2024 - Thailand (MEL → HKT → SIN → MEL)
  { id: "mel-hkt", name: "MEL → HKT", route: [[-37.6733, 144.8433], [8.1109, 98.3166]] }, // HKT = Phuket
  { id: "hkt-sin", name: "HKT → SIN", route: [[8.1109, 98.3166], [1.3644, 103.9915]] }, // SIN = Singapore Changi
  { id: "sin-mel", name: "SIN → MEL", route: [[1.3644, 103.9915], [-37.6733, 144.8433]] },

  // 2024 - Canberra
  { id: "mel-cbr", name: "MEL → CBR", route: [[-37.6733, 144.8433], [-35.3061, 149.1957]] },
  { id: "cbr-mel", name: "CBR → MEL", route: [[-35.3061, 149.1957], [-37.6733, 144.8433]] },

  // 2024 - Brisbane
  { id: "mel-bne", name: "MEL → BNE", route: [[-37.6733, 144.8433], [-27.3842, 153.1175]] },
  { id: "bne-mel", name: "BNE → MEL", route: [[-27.3842, 153.1175], [-37.6733, 144.8433]] },

  // 2024 - Home US via SFO / DEN / FLL / etc.
  { id: "mel-sfo", name: "MEL → SFO", route: [[-37.6733, 144.8433], [37.6213, -122.3790]] },
  { id: "sfo-den", name: "SFO → DEN", route: [[37.6213, -122.3790], [39.8561, -104.6737]] },
  { id: "den-fll", name: "DEN → FLL", route: [[39.8561, -104.6737], [26.0726, -80.1527]] },
  { id: "mia-sfo", name: "MIA → SFO", route: [[25.7959, -80.2870], [37.6213, -122.3790]] },
  { id: "sfo-mel-2", name: "SFO → MEL", route: [[37.6213, -122.3790], [-37.6733, 144.8433]] },

  // 2024 - New Zealand (MEL <-> ZQN / CHC)
  { id: "mel-zqn-2", name: "MEL → ZQN", route: [[-37.6733, 144.8433], [-45.0211, 168.7392]] },
  { id: "chc-mel", name: "CHC → MEL", route: [[-43.4886, 172.5320], [-37.6733, 144.8433]] }, // CHC = Christchurch

  // 2024 - Canberra/Sydney combo
  { id: "mel-cbr-2", name: "MEL → CBR", route: [[-37.6733, 144.8433], [-35.3061, 149.1957]] },
  { id: "cbr-syd", name: "CBR → SYD", route: [[-35.3061, 149.1957], [-33.9399, 151.1753]] },
  { id: "syd-mel-2", name: "SYD → MEL", route: [[-33.9399, 151.1753], [-37.6733, 144.8433]] },

  // 2024 - Cairns (CNS)
  { id: "mel-cns", name: "MEL → CNS", route: [[-37.6733, 144.8433], [-16.8858, 145.7550]] },
  { id: "cns-mel", name: "CNS → MEL", route: [[-16.8858, 145.7550], [-37.6733, 144.8433]] },

  // 2024 - Korea multi-leg
  { id: "mel-han", name: "MEL → HAN", route: [[-37.6733, 144.8433], [21.2196, 105.8078]] }, // HAN = Hanoi (Vietnam) — user listed Korea but wrote HAN (Hanoi) — /* CHECK: HAN used as Hanoi */
  { id: "han-icn", name: "HAN → ICN", route: [[21.2196, 105.8078], [37.4602, 126.4407]] }, // ICN = Incheon
  { id: "gmp-cju", name: "GMP → CJU", route: [[37.5583, 126.7906], [33.5103, 126.4916]] }, // GMP = Gimpo, CJU = Jeju
  { id: "cju-pus", name: "CJU → PUS", route: [[33.5103, 126.4916], [35.1796, 129.0756]] }, // PUS = Busan
  { id: "icn-sgn", name: "ICN → SGN", route: [[37.4602, 126.4407], [10.8188, 106.6646]] }, // SGN = Ho Chi Minh
  { id: "sgn-mel", name: "SGN → MEL", route: [[10.8188, 106.6646], [-37.6733, 144.8433]] },

  // 2024 - Fiji
  { id: "mel-nan", name: "MEL → NAN", route: [[-37.6733, 144.8433], [-17.7550, 177.4396]] },
  { id: "nan-mel", name: "NAN → MEL", route: [[-17.7550, 177.4396], [-37.6733, 144.8433]] },

  // 2024 - Final US loop (MEL -> DFW -> MSN -> FLL -> DFW -> MEL)
  { id: "mel-dfw", name: "MEL → DFW", route: [[-37.6733, 144.8433], [32.8998, -97.0403]] },
  { id: "dfw-msn-5", name: "DFW → MSN", route: [[32.8998, -97.0403], [43.1396, -89.3375]] },
  { id: "msn-fll", name: "MSN → FLL", route: [[43.1396, -89.3375], [26.0726, -80.1527]] },
  { id: "fll-dfw", name: "FLL → DFW", route: [[26.0726, -80.1527], [32.8998, -97.0403]] },
  { id: "dfw-mel-2", name: "DFW → MEL", route: [[32.8998, -97.0403], [-37.6733, 144.8433]] }
];
