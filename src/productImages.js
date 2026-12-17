// Product photography for the demo catalogue.
// Every photo is a freely licensed image from Wikimedia Commons, downloaded
// and served from this app (no hotlinking, no scraping from store sites).
// They are representative photos of each part type, not shots of the exact
// SKU in the product name. Credits are listed in the About page.
const BASE = "/img/products";

const IMAGES = {
  motherboardMsi: `${BASE}/motherboard-msi.jpg`,
  motherboardAsus: `${BASE}/motherboard-asus.jpg`,
  motherboardGigabyte: `${BASE}/motherboard-gigabyte.jpg`,
  cpuIntel: `${BASE}/cpu-intel.jpg`,
  cpuAmd: `${BASE}/cpu-amd.jpg`,
  graphicsCard: `${BASE}/graphics-card.jpg`,
  pcCase: `${BASE}/case.jpg`,
  ssdNvme: `${BASE}/ssd-nvme.jpg`,
  ssdSata: `${BASE}/ssd-sata.jpg`,
  hdd: `${BASE}/hdd.jpg`,
  memory: `${BASE}/memory.jpg`,
  monitor: `${BASE}/monitor.jpg`,
  cooler: `${BASE}/cooler.jpg`
};

export const CREDITS = [
  {
    file: "motherboard-asus.jpg",
    title: "Asus ROG Strix Z390-F Gaming motherboard",
    author: "PantheraLeo1359531",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Asus-ROG-Strix-Z390-F-Gaming-Motherboard_20201120_DSC6025.jpg"
  },
  {
    file: "motherboard-msi.jpg",
    title: "MSI 865PE Neo2-P motherboard",
    author: "ProjectManhattan",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:MSI_865PE_Neo2-P_motherboard.jpg"
  },
  {
    file: "motherboard-gigabyte.jpg",
    title: "Gigabyte G1.Sniper 5 motherboard",
    author: "Solomon203",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Gigabyte_G1.Sniper_5_20130910.jpg"
  },
  {
    file: "cpu-intel.jpg",
    title: "Intel Core i5-11400 processor",
    author: "4300streetcar",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Intel_Core_i5_11400.jpg"
  },
  {
    file: "cpu-amd.jpg",
    title: "AMD Ryzen processor and board",
    author: "Blake Patterson",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Ryzen_update_to_gaming_PC_-_52625467376.jpg"
  },
  {
    file: "graphics-card.jpg",
    title: "MSI GeForce RTX 2080 Gaming X Trio",
    author: "Jacek Halicki",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:2023_MSI_GeForce_RTX_2080_Gaming_X_Trio_(3).jpg"
  },
  {
    file: "case.jpg",
    title: "Corsair 4000D Airflow mid-tower case",
    author: "PJ",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Corsair_4000D_Airflow_mid-tower_ATX_case.tif"
  },
  {
    file: "ssd-nvme.jpg",
    title: "Samsung 980 PRO Plus 500GB NVMe SSD",
    author: "Jacek Halicki",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:2023_Nap%C4%99d_Samsung_980_PRO_Plus_500GB_(1).jpg"
  },
  {
    file: "ssd-sata.jpg",
    title: "Intel DC S3700 SATA SSD",
    author: "Dsimic",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Intel_DC_S3700_SSD_series,_top_side_of_a_100_GB_SATA_3.0_model.jpg"
  },
  {
    file: "hdd.jpg",
    title: "Seagate BarraCuda 2TB 3.5-inch SATA HDD",
    author: "ITEagle Europe - Sebastiaan Broekhoven",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Seagate_BarraCuda_Compute_2TB_3.5-inch_SATA_HDD_-_top_view.jpg"
  },
  {
    file: "memory.jpg",
    title: "Corsair DDR4 memory kit",
    author: "Bretwa",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:2*8Go_DDR4_Corsair_-_2018-05-08.jpg"
  },
  {
    file: "monitor.jpg",
    title: "EIZO Foris FG2421 monitor",
    author: "Lucasbosch",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
  },
  {
    file: "cooler.jpg",
    title: "Endorfy Fera 5 ARGB CPU cooler",
    author: "Jacek Halicki",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:2023_Ch%C5%82odzenie_procesora_Endorfy_Fera_5_ARGB.jpg"
  }
];

export const imageFor = product => {
  const title = (product.title || "").toLowerCase();
  const brand = (product.Brand || "").toLowerCase();

  switch (product.category) {
    case "Motherboard":
      if (brand.indexOf("msi") > -1) return IMAGES.motherboardMsi;
      if (brand.indexOf("asus") > -1) return IMAGES.motherboardAsus;
      return IMAGES.motherboardGigabyte;
    case "Processors":
      return brand.indexOf("amd") > -1 ? IMAGES.cpuAmd : IMAGES.cpuIntel;
    case "Graphic Card":
      return IMAGES.graphicsCard;
    case "Cases":
      return IMAGES.pcCase;
    case "Ram":
      return IMAGES.memory;
    case "Monitors":
      return IMAGES.monitor;
    case "Fans and Coolers":
      return IMAGES.cooler;
    case "SSD":
      if (title.indexOf("hdd") > -1) return IMAGES.hdd;
      if (
        title.indexOf("m.2") > -1 ||
        title.indexOf("nvme") > -1 ||
        title.indexOf("980 pro") > -1 ||
        title.indexOf("aorus") > -1
      ) {
        return IMAGES.ssdNvme;
      }
      return IMAGES.ssdSata;
    default:
      return IMAGES.motherboardGigabyte;
  }
};

export default imageFor;
