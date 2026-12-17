export const PHONE = "(888) 244-8935";
export const PHONE_HREF = "tel:+18882448935";
export const EMAIL = "parts@byusedparts.com";
export const EMAIL_HREF = "mailto:parts@byusedparts.com";
export const ADDRESS = "4820 Industrial Blvd, Detroit, MI 48201";
export const HOURS = "Mon\u2013Sat 8AM\u20137PM EST";

import engine from "@/assets/cat-engine.jpg";
import transmission from "@/assets/cat-transmission.jpg";
import exterior from "@/assets/products/shock-absorbers.jpg";

// Product images — local assets in src/assets/products
import imgFordExpedition from "@/assets/products/Ford-Expedition-Engine.webp";
import imgHondaCRV from "@/assets/products/Honda-CRV-Engine.webp";
import imgK20 from "@/assets/products/K20-Engine.webp";
import imgNissanAltima from "@/assets/products/Nissan-Altima-Engine.webp";
import imgToyotaRAV4 from "@/assets/products/Toyota-RAV4-Engine.webp";
import img6L80 from "@/assets/products/6l80-Transmission.webp";
import imgHondaAccordTrans from "@/assets/products/Honda-Accord-Transmission.webp";
import imgJeepGCTrans from "@/assets/products/Jeep-Grand-Cherokee-Transmission.webp";
import imgNissanSentraTrans from "@/assets/products/Nissan-Sentra-Transmission.webp";
import imgToyotaTacomaTrans from "@/assets/products/Toyota-Tacoma-Transmission.webp";
import imgAirFilter from "@/assets/products/air-filter.jpg";
import imgBattery from "@/assets/products/battery.jpg";
import imgCabinFilter from "@/assets/products/cabin-filter.jpg";
import imgShockAbsorbers from "@/assets/products/shock-absorbers.jpg";
import imgSparkPlugs from "@/assets/products/spark-plugs.jpg";

export const CATEGORIES = [
  { slug: "engines", name: "Engines", image: engine },
  { slug: "transmissions", name: "Transmissions", image: transmission },
  { slug: "other", name: "Other Parts", image: exterior },
];

export const BRANDS = [
  "Ford", "Chevrolet", "Honda", "Toyota", "Jeep",
  "Mitsubishi", "Dodge", "Scion", "Nissan", "GMC",
];

// Fallback images per category for any product image that fails to load.
export const CATEGORY_FALLBACK: Record<string, string> = {
  engines: engine,
  transmissions: transmission,
  other: exterior,
};

export interface Product {
  id: string;
  title: string;
  image: string;
  category: string;
  compatibility: string;
  condition: "OEM" | "Aftermarket" | "Refurbished";
  stock: "In Stock" | "Limited" | "Special Order";
  price?: number;
  sku: string;
  warranty: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  // ENGINES (5)
  {
    id: "p-001",
    title: "Ford Expedition 5.4L V8 Engine",
    image: imgFordExpedition,
    category: "engines",
    compatibility: "Ford Expedition / F-150 / Lincoln Navigator 2004-2014",
    condition: "OEM",
    stock: "In Stock",
    price: 4795,
    sku: "ENG-FRD-EXP-54",
    warranty: "12-Month Limited Warranty",
    description: "Genuine Ford 5.4L Triton V8 pulled from a low-mileage Expedition. Compression and leak-down tested in-house, with all sensors, intake manifold and accessory drive included. Ready for direct fitment.",
  },
  {
    id: "p-002",
    title: "Honda CR-V 2.4L i-VTEC Engine",
    image: imgHondaCRV,
    category: "engines",
    compatibility: "Honda CR-V 2007-2014 (K24Z series)",
    condition: "OEM",
    stock: "In Stock",
    price: 2895,
    sku: "ENG-HND-CRV-24",
    warranty: "12-Month Limited",
    description: "Low-mileage Honda K24Z i-VTEC engine assembly from a CR-V donor. Includes intake manifold, throttle body, exhaust manifold and all original sensors. Pressure tested and ready to install.",
  },
  {
    id: "p-003",
    title: "Honda K20 2.0L i-VTEC Engine",
    image: imgK20,
    category: "engines",
    compatibility: "Honda Civic Si / Acura RSX / Integra Type R 2002-2011",
    condition: "OEM",
    stock: "Limited",
    price: 3495,
    sku: "ENG-HND-K20",
    warranty: "12-Month Limited",
    description: "Legendary Honda K20 i-VTEC four-cylinder — the swap-builder's favourite. Inspected, compression-tested and supplied complete with intake, exhaust manifold and ECU harness connectors.",
  },
  {
    id: "p-004",
    title: "Nissan Altima 2.5L QR25DE Engine",
    image: imgNissanAltima,
    category: "engines",
    compatibility: "Nissan Altima / Rogue / Sentra SR 2007-2018",
    condition: "OEM",
    stock: "In Stock",
    price: 2295,
    sku: "ENG-NIS-ALT-25",
    warranty: "12-Month Limited",
    description: "Genuine Nissan QR25DE 2.5L four-cylinder engine assembly with low miles. Timing chain inspected, oil consumption verified, and all ancillaries included.",
  },
  {
    id: "p-005",
    title: "Toyota RAV4 2.5L 2AR-FE Engine",
    image: imgToyotaRAV4,
    category: "engines",
    compatibility: "Toyota RAV4 / Camry / Highlander 2009-2018",
    condition: "OEM",
    stock: "In Stock",
    price: 2695,
    sku: "ENG-TOY-RAV-25",
    warranty: "12-Month Limited",
    description: "Toyota 2AR-FE 2.5L Dual-VVT-i engine with verified low mileage. Pulled, cleaned and tested with full compression report. Direct OEM replacement for RAV4 and shared-platform models.",
  },

  // TRANSMISSIONS (5)
  {
    id: "p-006",
    title: "GM 6L80 6-Speed Automatic Transmission",
    image: img6L80,
    category: "transmissions",
    compatibility: "Chevrolet Silverado / Tahoe / GMC Sierra / Yukon 2007-2018",
    condition: "Refurbished",
    stock: "In Stock",
    price: 3495,
    sku: "TRN-GM-6L80",
    warranty: "18-Month Powertrain Warranty",
    description: "Professionally rebuilt GM 6L80 six-speed automatic with upgraded clutch packs, fresh solenoids, new torque converter and OEM seals. Bench-tested before dispatch.",
  },
  {
    id: "p-007",
    title: "Honda Accord 5-Speed Automatic Transmission",
    image: imgHondaAccordTrans,
    category: "transmissions",
    compatibility: "Honda Accord 2.4L / 3.5L V6 2008-2017",
    condition: "OEM",
    stock: "In Stock",
    price: 1995,
    sku: "TRN-HND-ACC-5AT",
    warranty: "12-Month Powertrain",
    description: "Genuine Honda automatic transmission pulled from a low-mileage Accord. Line pressure and shift quality verified. Comes complete with torque converter and external cooler lines.",
  },
  {
    id: "p-008",
    title: "Jeep Grand Cherokee 5-Speed Automatic Transmission",
    image: imgJeepGCTrans,
    category: "transmissions",
    compatibility: "Jeep Grand Cherokee / Commander 5.7L HEMI 2005-2010 (W5A580)",
    condition: "Refurbished",
    stock: "Limited",
    price: 2495,
    sku: "TRN-JEEP-GC-W5A",
    warranty: "18-Month Powertrain",
    description: "Rebuilt W5A580 five-speed automatic for Jeep Grand Cherokee HEMI applications. New clutches, bands and solenoid pack. Ready to bolt up to your 5.7L driveline.",
  },
  {
    id: "p-009",
    title: "Nissan Sentra CVT Transmission",
    image: imgNissanSentraTrans,
    category: "transmissions",
    compatibility: "Nissan Sentra / Versa / Juke 1.8L \u2014 1.6L 2013-2019 (JF015E)",
    condition: "Refurbished",
    stock: "In Stock",
    price: 1695,
    sku: "TRN-NIS-SEN-CVT",
    warranty: "12-Month Warranty",
    description: "Reconditioned Nissan JF015E CVT with updated valve body, fresh NS-3 fluid, and replaced steel belt where indicated. Bench-tested for line pressure and ratio sweep.",
  },
  {
    id: "p-010",
    title: "Toyota Tacoma 6-Speed Automatic Transmission",
    image: imgToyotaTacomaTrans,
    category: "transmissions",
    compatibility: "Toyota Tacoma 4.0L V6 / 2.7L 4x2 / 4x4 2016-2022 (AC60F)",
    condition: "OEM",
    stock: "In Stock",
    price: 2895,
    sku: "TRN-TOY-TAC-6AT",
    warranty: "18-Month Powertrain",
    description: "Genuine Toyota six-speed automatic from a low-mileage Tacoma. Inspected, fluid flushed and shift-tested. Includes torque converter and transfer-case mating surface ready for 4x4 fitment.",
  },

  // OTHER (5)
  {
    id: "p-011",
    title: "Premium Engine Air Filter",
    image: imgAirFilter,
    category: "other",
    compatibility: "Multi-fit \u2014 Ford / GM / Honda / Toyota / Nissan applications",
    condition: "Aftermarket",
    stock: "In Stock",
    price: 24,
    sku: "FLT-AIR-PRM",
    warranty: "12-Month Warranty",
    description: "High-flow pleated paper air filter with reinforced rubber gasket for a leak-tight seal. Captures 99% of road dust while improving airflow over worn OEM filters. Common applications listed at checkout.",
  },
  {
    id: "p-012",
    title: "AGM Automotive Battery \u2014 850 CCA",
    image: imgBattery,
    category: "other",
    compatibility: "Universal Group 65 / Group 75 / Group H7 applications",
    condition: "Aftermarket",
    stock: "In Stock",
    price: 269,
    sku: "ELE-BAT-AGM-65",
    warranty: "48-Month Warranty",
    description: "Spill-proof AGM battery rated 850 cold cranking amps. Vibration-resistant case ideal for start-stop systems, trucks and accessory-heavy builds. Maintenance-free with sealed terminals.",
  },
  {
    id: "p-013",
    title: "Activated Carbon Cabin Air Filter",
    image: imgCabinFilter,
    category: "other",
    compatibility: "Multi-fit \u2014 Honda / Toyota / Nissan / Ford passenger cabins",
    condition: "Aftermarket",
    stock: "In Stock",
    price: 19,
    sku: "FLT-CAB-CARB",
    warranty: "12-Month Warranty",
    description: "Three-layer cabin filter with activated carbon core that traps pollen, dust, exhaust fumes and odours before they reach the HVAC vents. Drop-in replacement for most popular passenger vehicles.",
  },
  {
    id: "p-014",
    title: "Heavy-Duty Shock Absorber Pair",
    image: imgShockAbsorbers,
    category: "other",
    compatibility: "Light truck & SUV \u2014 F-150 / Silverado / Tacoma / Grand Cherokee",
    condition: "Aftermarket",
    stock: "Limited",
    price: 189,
    sku: "SUS-SHK-HD-PR",
    warranty: "5-Year Limited",
    description: "Pair of nitrogen gas-charged twin-tube shock absorbers with hardened chrome piston rods. Restores OEM ride control and improves load handling on trucks, SUVs and crossovers.",
  },
  {
    id: "p-015",
    title: "Iridium Spark Plug Set (4-Pack)",
    image: imgSparkPlugs,
    category: "other",
    compatibility: "Multi-fit \u2014 most 4-cylinder gasoline engines (Honda / Toyota / Nissan / Ford)",
    condition: "Aftermarket",
    stock: "In Stock",
    price: 39,
    sku: "ELE-SPK-IRD-4",
    warranty: "60,000-Mile Service Life",
    description: "Set of four iridium-tipped spark plugs pre-gapped for most modern four-cylinder engines. Sharper ignition, smoother idle and improved fuel economy versus worn copper plugs.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Marcus R.",
    vehicle: "Jeep Grand Cherokee HEMI",
    text: "Found a rebuilt W5A580 transmission I'd been hunting for months. The team confirmed fitment over the phone and shipped within 48 hours. Bolted right in.",
  },
  {
    name: "Sarah K.",
    vehicle: "Honda CR-V",
    text: "Their parts specialist actually knew their stuff. Got me the right K24 engine assembly with every sensor I needed \u2014 saved me from ordering the wrong donor twice.",
  },
  {
    name: "James T.",
    vehicle: "Toyota Tacoma 4x4",
    text: "Hard-to-find OEM six-speed for my Tacoma, fair price, real warranty. Beats every dealership quote I got. Ten-star service.",
  },
];
