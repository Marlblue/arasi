// Katalog barang di /produk. Gambar barang ada di public/assets/img/barang/<slug>.jpg.

export const kategoriProduk = [
  { id: "listrik", nama: "Listrik & kontrol" },
  { id: "pneumatik", nama: "Pneumatik & hidrolik" },
  { id: "transmisi", nama: "Transmisi & handling" },
  { id: "pelumas", nama: "Pelumas & utilitas" },
  { id: "perkakas", nama: "Perkakas & alat ukur" },
  { id: "custom", nama: "Custom part" },
] as const;

export type KategoriProduk = (typeof kategoriProduk)[number]["id"];

export type Barang = { slug: string; brand: string; nama: string; kategori: KategoriProduk };

export const barang: Barang[] = [
  { slug: "schneider", brand: "Schneider Electric", nama: "MCCB / circuit breaker", kategori: "listrik" },
  { slug: "mitsubishi", brand: "Mitsubishi Electric", nama: "Circuit protector", kategori: "listrik" },
  { slug: "omron", brand: "Omron", nama: "Safety light curtain", kategori: "listrik" },
  { slug: "autonics", brand: "Autonics", nama: "Sensor tekanan", kategori: "listrik" },
  { slug: "idec", brand: "IDEC", nama: "Push button HA-C10", kategori: "listrik" },
  { slug: "hanyoung", brand: "Hanyoung Nux", nama: "Push button & selector switch", kategori: "listrik" },
  { slug: "fuji-electric", brand: "Fuji Electric", nama: "Pilot lamp", kategori: "listrik" },
  { slug: "haiwell", brand: "Haiwell", nama: "HMI touch panel", kategori: "listrik" },
  { slug: "moflon", brand: "Moflon", nama: "Slip ring", kategori: "listrik" },
  { slug: "festo", brand: "Festo", nama: "Silinder pneumatik kompak", kategori: "pneumatik" },
  { slug: "smc", brand: "SMC", nama: "Guided cylinder", kategori: "pneumatik" },
  { slug: "bosch-rexroth", brand: "Bosch Rexroth", nama: "Vane pump hidrolik", kategori: "pneumatik" },
  { slug: "omega-air", brand: "Omega Air", nama: "Condensate drain", kategori: "pneumatik" },
  { slug: "nissei-gtr", brand: "Nissei GTR", nama: "Gear reducer", kategori: "transmisi" },
  { slug: "megadyne", brand: "Megadyne", nama: "Timing belt", kategori: "transmisi" },
  { slug: "forbo-siegling", brand: "Forbo Siegling", nama: "Flat belt conveyor", kategori: "transmisi" },
  { slug: "black-bear", brand: "Black Bear", nama: "Electric chain hoist", kategori: "transmisi" },
  { slug: "mobil-dte", brand: "Mobil", nama: "DTE 10 Excel 68 (oli hidrolik)", kategori: "pelumas" },
  { slug: "shell-gadus", brand: "Shell", nama: "Gadus (grease)", kategori: "pelumas" },
  { slug: "hencolin", brand: "Hencolin", nama: "Filter V-bank", kategori: "pelumas" },
  { slug: "oil-skimmer", brand: "Oil skimmer", nama: "Oil skimmer untuk mesin CNC", kategori: "pelumas" },
  { slug: "makita", brand: "Makita", nama: "Cordless blower 18V", kategori: "perkakas" },
  { slug: "elora", brand: "Elora", nama: "Ring slogging spanner", kategori: "perkakas" },
  { slug: "ophir", brand: "Ophir", nama: "Sensor daya laser", kategori: "perkakas" },
  { slug: "baut-titanium", brand: "Custom", nama: "Baut titanium Ti M14", kategori: "custom" },
];
