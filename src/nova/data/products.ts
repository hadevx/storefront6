import type { CategoryId, Product, SpecGroup, StockStatus, StoryBlock } from "../types";
import { IMG } from "./images";

/* ---------------------------------------------------------------------------
   Authoring helpers
   Products carry a lot of structure. These keep the catalogue readable without
   flattening the data into something the UI can't tell apart.
--------------------------------------------------------------------------- */

type StoryTuple = [eyebrow: string, title: string, body: string, image: string];

const story = (blocks: StoryTuple[]): StoryBlock[] =>
  blocks.map(([eyebrow, title, body, image], i) => ({
    index: String(i + 1).padStart(2, "0"),
    eyebrow,
    title,
    body,
    image,
  }));

const spec = (title: string, items: [string, string][]): SpecGroup => ({
  title,
  items: items.map(([label, value]) => ({ label, value })),
});

const color = (name: string, hex: string, hexAlt?: string) => ({ name, hex, hexAlt });

const variants = (entries: [string, number][]) =>
  entries.map(([label, priceDelta]) => ({ label, priceDelta }));

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Fallback narrative so every product page has a story section worth reading. */
const CATEGORY_STORY: Record<CategoryId, (imgs: string[]) => StoryBlock[]> = {
  smartphones: (i) =>
    story([
      ["Camera", "Capture detail beyond perception.", "A sensor tuned for low light and a pipeline that stops guessing. What you saw is what you keep.", i[0]],
      ["Performance", "Power without compromise.", "Sustained speed, not benchmark speed. It stays fast on hour three.", i[1] ?? i[0]],
      ["Battery", "Built for your longest days.", "All-day endurance with fast top-ups that give you hours in minutes.", i[2] ?? i[0]],
    ]),
  laptops: (i) =>
    story([
      ["Silicon", "Desktop class, laptop quiet.", "A processor that holds its peak under load — and a chassis that never announces it.", i[0]],
      ["Display", "Colour you can trust.", "Reference-grade panel, calibrated at the factory, consistent from the first frame.", i[1] ?? i[0]],
      ["Endurance", "Leave the charger.", "Real-world all-day battery, measured on real workloads rather than a loop of video.", i[2] ?? i[0]],
    ]),
  tablets: (i) =>
    story([
      ["Surface", "Thinking, made visible.", "Zero-latency input on glass that reads like paper and reacts like software.", i[0]],
      ["Portability", "Everything, nothing extra.", "The full workflow at a weight you stop noticing after ten minutes.", i[1] ?? i[0]],
      ["Display", "Every pixel accounted for.", "Deep blacks, no bloom, and a refresh rate that follows what you're doing.", i[2] ?? i[0]],
    ]),
  audio: (i) =>
    story([
      ["Silence", "Subtraction before addition.", "Adaptive cancellation reads the room hundreds of times a second, then removes it.", i[0]],
      ["Stage", "A room that isn't there.", "Spatial rendering with head tracking places instruments, not channels.", i[1] ?? i[0]],
      ["Comfort", "Built for the long listen.", "Weight distributed where it disappears. Hour six feels like hour one.", i[2] ?? i[0]],
    ]),
  gaming: (i) =>
    story([
      ["Frames", "Latency is the whole game.", "Headroom held frame after frame, so the difficulty stays in the game.", i[0]],
      ["Feel", "Every surface, felt.", "Haptics with resolution — texture, tension and recoil rendered in your hands.", i[1] ?? i[0]],
      ["Silence", "Loud game, quiet machine.", "Thermals engineered so the only thing you hear is the soundtrack.", i[2] ?? i[0]],
    ]),
  cameras: (i) =>
    story([
      ["Sensor", "Light, faithfully recorded.", "Full-frame capture with the dynamic range to hold a highlight and a shadow at once.", i[0]],
      ["Focus", "It finds the eye first.", "Subject detection that locks on and stays there, through motion and through glass.", i[1] ?? i[0]],
      ["Body", "Made to be used.", "Weather sealing, real dials, and a grip designed for the eleventh hour of a shoot.", i[2] ?? i[0]],
    ]),
  "smart-home": (i) =>
    story([
      ["Sound", "Fills the room, not the corner.", "Drivers aimed deliberately, then tuned to the acoustics of your space.", i[0]],
      ["Presence", "Technology that recedes.", "Materials chosen so it reads as furniture until the moment you need it.", i[1] ?? i[0]],
      ["Control", "Everything, one gesture away.", "Local processing keeps responses instant and your household data at home.", i[2] ?? i[0]],
    ]),
  accessories: (i) =>
    story([
      ["Precision", "The details you touch most.", "Tolerances measured in fractions of a millimetre, because your hands notice.", i[0]],
      ["Materials", "Chosen, not specified.", "Metal, glass and polymer selected for how they age rather than how they cost.", i[1] ?? i[0]],
      ["Endurance", "Built past the warranty.", "Rated for years of daily use, then tested well beyond it.", i[2] ?? i[0]],
    ]),
};

interface Draft {
  brand: string;
  name: string;
  category: CategoryId;
  descriptor: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  rating: number;
  reviews: number;
  stock: number;
  status?: StockStatus;
  badges?: string[];
  features: string[];
  colors: ReturnType<typeof color>[];
  variants: ReturnType<typeof variants>;
  specs: SpecGroup[];
  story?: StoryBlock[];
  released: string;
  featured?: boolean;
}

const build = (drafts: Draft[]): Product[] =>
  drafts.map((d, i) => ({
    ...d,
    id: `nova-${String(i + 1).padStart(3, "0")}`,
    slug: slugify(`${d.brand} ${d.name}`),
    status: d.status ?? (d.stock === 0 ? "sold-out" : d.stock <= 4 ? "low-stock" : "in-stock"),
    story: d.story ?? CATEGORY_STORY[d.category](d.images),
  }));

/* ---------------------------------------------------------------------------
   Catalogue
--------------------------------------------------------------------------- */

export const PRODUCTS: Product[] = build([
  /* ------------------------------- SMARTPHONES ---------------------------- */
  {
    brand: "Apple",
    name: "iPhone 16 Pro",
    category: "smartphones",
    descriptor: "Titanium flagship",
    tagline: "The most capable camera we have ever put in a pocket.",
    description:
      "A grade-5 titanium body wrapped around the A18 Pro. The 48MP fusion camera captures in ProRAW at full resolution, and the Super Retina XDR panel holds 2000 nits outdoors without flinching.",
    price: 1199,
    images: [IMG.phoneProBack, IMG.phoneCameraMacro, IMG.phoneOnCloth, IMG.phoneLock],
    rating: 4.9,
    reviews: 2841,
    stock: 24,
    badges: ["Flagship"],
    features: ["5G", "OLED", "120Hz", "Titanium", "Water Resistant", "Fast Charge", "AI"],
    colors: [
      color("Natural Titanium", "#b6b0a6"),
      color("Black Titanium", "#2a2a2c"),
      color("Desert", "#c0a380"),
    ],
    variants: variants([
      ["128GB", 0],
      ["256GB", 100],
      ["512GB", 300],
      ["1TB", 500],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.3"'],
        ["Technology", "Super Retina XDR OLED"],
        ["Refresh", "1–120Hz ProMotion"],
        ["Peak brightness", "2000 nits"],
      ]),
      spec("Performance", [
        ["Chip", "A18 Pro"],
        ["Memory", "8GB"],
        ["Neural engine", "16-core"],
        ["Storage", "128GB – 1TB"],
      ]),
      spec("Camera", [
        ["Main", "48MP fusion, ƒ/1.78"],
        ["Ultra wide", "48MP, ƒ/2.2"],
        ["Telephoto", "12MP, 5× optical"],
        ["Video", "4K120 Dolby Vision"],
      ]),
      spec("Body", [
        ["Frame", "Grade-5 titanium"],
        ["Weight", "199g"],
        ["Water resistance", "IP68, 6m"],
        ["Port", "USB-C, USB 3"],
      ]),
    ],
    story: story([
      ["Camera", "Capture detail beyond perception.", "Four focal lengths, one colour science. Shoot in ProRAW at 48MP and keep every decision open until the edit.", IMG.phoneCameraMacro],
      ["Performance", "Power without compromise.", "A18 Pro pairs a 6-core CPU with hardware ray tracing — console rendering on a 199-gram device.", IMG.silicon],
      ["Battery", "Built for your longest days.", "Up to 27 hours of video, and a fast charge that returns half the tank while you make coffee.", IMG.phoneLock],
    ]),
    released: "2025-09-20",
    featured: true,
  },
  {
    brand: "Samsung",
    name: "Galaxy S25 Ultra",
    category: "smartphones",
    descriptor: "200MP flagship",
    tagline: "A 200-megapixel sensor with a pen still tucked inside.",
    description:
      "The Dynamic AMOLED 2X panel reaches 2600 nits, the S Pen remains housed in the frame, and the 200MP main sensor bins down to a genuinely clean 12MP in the dark.",
    price: 1299,
    originalPrice: 1419,
    images: [IMG.phoneAndroid, IMG.phoneDesk, IMG.phoneOutdoor],
    rating: 4.8,
    reviews: 1962,
    stock: 18,
    badges: ["Editor's pick"],
    features: ["5G", "OLED", "120Hz", "Water Resistant", "Fast Charge", "AI", "8K"],
    colors: [color("Titanium Grey", "#8d8d92"), color("Midnight", "#191b1f"), color("Silverblue", "#9fb0c2")],
    variants: variants([
      ["256GB", 0],
      ["512GB", 120],
      ["1TB", 340],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.9"'],
        ["Technology", "Dynamic AMOLED 2X"],
        ["Refresh", "1–120Hz"],
        ["Peak brightness", "2600 nits"],
      ]),
      spec("Performance", [
        ["Chip", "Snapdragon 8 Elite"],
        ["Memory", "12GB"],
        ["Storage", "256GB – 1TB"],
        ["Cooling", "Vapour chamber"],
      ]),
      spec("Camera", [
        ["Main", "200MP, ƒ/1.7"],
        ["Periscope", "50MP, 5× optical"],
        ["Ultra wide", "50MP"],
        ["Video", "8K30 / 4K120"],
      ]),
      spec("Power", [
        ["Battery", "5000mAh"],
        ["Wired", "45W"],
        ["Wireless", "15W"],
        ["Stylus", "S Pen, in-body"],
      ]),
    ],
    released: "2025-02-07",
    featured: true,
  },
  {
    brand: "Google",
    name: "Pixel 9 Pro",
    category: "smartphones",
    descriptor: "Computational imaging",
    tagline: "The camera that thinks after the shutter closes.",
    description:
      "Tensor G4 runs the imaging pipeline on-device, so the corrections happen before the file is written. Seven years of OS updates ship with it.",
    price: 999,
    images: [IMG.phoneOutdoor, IMG.phoneLock, IMG.phoneInHand],
    rating: 4.7,
    reviews: 1204,
    stock: 31,
    features: ["5G", "OLED", "120Hz", "AI", "Water Resistant", "Fast Charge"],
    colors: [color("Obsidian", "#1c1c1e"), color("Porcelain", "#ece7dd"), color("Hazel", "#8c8778")],
    variants: variants([
      ["128GB", 0],
      ["256GB", 100],
      ["512GB", 220],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.3"'],
        ["Technology", "Super Actua LTPO"],
        ["Refresh", "1–120Hz"],
        ["Peak brightness", "3000 nits"],
      ]),
      spec("Performance", [
        ["Chip", "Tensor G4"],
        ["Memory", "16GB"],
        ["Support", "7 years of updates"],
        ["Storage", "128GB – 512GB"],
      ]),
      spec("Camera", [
        ["Main", "50MP Octa PD"],
        ["Telephoto", "48MP, 5× optical"],
        ["Ultra wide", "48MP macro"],
        ["Front", "42MP autofocus"],
      ]),
    ],
    released: "2025-08-22",
  },
  {
    brand: "Nothing",
    name: "Phone (3)",
    category: "smartphones",
    descriptor: "Transparent design",
    tagline: "Hardware that shows its work.",
    description:
      "A transparent back, a Glyph interface that replaces notifications with light, and an OS stripped back to monochrome. Design as a feature, not a finish.",
    price: 649,
    images: [IMG.phoneNeon, IMG.phoneInHand, IMG.phoneOnLaptop],
    rating: 4.6,
    reviews: 738,
    stock: 3,
    badges: ["Cult favourite"],
    features: ["5G", "OLED", "120Hz", "Fast Charge", "USB-C"],
    colors: [color("Transparent Black", "#242427"), color("Transparent White", "#e6e6e4")],
    variants: variants([
      ["256GB", 0],
      ["512GB", 100],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.7"'],
        ["Technology", "LTPO AMOLED"],
        ["Refresh", "30–120Hz"],
        ["Peak brightness", "3000 nits"],
      ]),
      spec("Performance", [
        ["Chip", "Snapdragon 8s Gen 4"],
        ["Memory", "12GB"],
        ["Storage", "256GB – 512GB"],
        ["Interface", "Glyph Matrix"],
      ]),
      spec("Power", [
        ["Battery", "5000mAh"],
        ["Wired", "65W"],
        ["Wireless", "15W"],
        ["Port", "USB-C 3.2"],
      ]),
    ],
    released: "2025-07-15",
    featured: true,
  },
  {
    brand: "Apple",
    name: "iPhone 16",
    category: "smartphones",
    descriptor: "The essential one",
    tagline: "Everything that matters, nothing that doesn't.",
    description:
      "The A18 chip, a 48MP fusion camera and the Action button — in the aluminium body that most people actually want.",
    price: 899,
    images: [IMG.phoneInHand, IMG.phoneOnLaptop, IMG.phoneOnCloth],
    rating: 4.8,
    reviews: 3410,
    stock: 42,
    features: ["5G", "OLED", "Water Resistant", "Fast Charge", "USB-C", "AI"],
    colors: [color("Ultramarine", "#4b64c4"), color("Teal", "#8fb5a9"), color("Black", "#1a1a1c")],
    variants: variants([
      ["128GB", 0],
      ["256GB", 100],
      ["512GB", 300],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.1"'],
        ["Technology", "Super Retina XDR"],
        ["Refresh", "60Hz"],
        ["Peak brightness", "2000 nits"],
      ]),
      spec("Performance", [
        ["Chip", "A18"],
        ["Memory", "8GB"],
        ["Neural engine", "16-core"],
        ["Storage", "128GB – 512GB"],
      ]),
      spec("Camera", [
        ["Main", "48MP fusion"],
        ["Ultra wide", "12MP"],
        ["Video", "4K60 Dolby Vision"],
        ["Front", "12MP TrueDepth"],
      ]),
    ],
    released: "2025-09-20",
  },
  {
    brand: "Apple",
    name: "iPhone 15",
    category: "smartphones",
    descriptor: "Previous generation",
    tagline: "Still excellent. Now considerably less expensive.",
    description:
      "The A16 Bionic, Dynamic Island and a 48MP main camera. A full generation of engineering, at a price that has finally settled.",
    price: 749,
    originalPrice: 899,
    images: [IMG.phoneGold, IMG.phoneOnCloth],
    rating: 4.7,
    reviews: 5120,
    stock: 9,
    badges: ["Sale"],
    features: ["5G", "OLED", "Water Resistant", "USB-C"],
    colors: [color("Yellow", "#e8d9a8"), color("Pink", "#e6c8c9"), color("Black", "#1f1f21")],
    variants: variants([
      ["128GB", 0],
      ["256GB", 100],
    ]),
    specs: [
      spec("Display", [
        ["Size", '6.1"'],
        ["Technology", "Super Retina XDR"],
        ["Refresh", "60Hz"],
        ["Peak brightness", "2000 nits"],
      ]),
      spec("Performance", [
        ["Chip", "A16 Bionic"],
        ["Memory", "6GB"],
        ["Storage", "128GB – 256GB"],
        ["Port", "USB-C"],
      ]),
    ],
    released: "2023-09-22",
  },

  /* --------------------------------- LAPTOPS ------------------------------ */
  {
    brand: "Apple",
    name: 'MacBook Pro 16" M4 Max',
    category: "laptops",
    descriptor: "Studio in a bag",
    tagline: "Desktop performance that never raises its voice.",
    description:
      "Sixteen performance cores, a 40-core GPU and up to 128GB of unified memory behind a nano-texture XDR display. Renders finish before the fans are audible.",
    price: 3499,
    images: [IMG.laptopTopDown, IMG.laptopDark, IMG.laptopSilver, IMG.laptopGlow],
    rating: 4.9,
    reviews: 892,
    stock: 12,
    badges: ["Pro"],
    features: ["OLED", "120Hz", "USB-C", "Fast Charge", "AI"],
    colors: [color("Space Black", "#26262a"), color("Silver", "#d6d6d8")],
    variants: variants([
      ["M4 Max / 36GB / 1TB", 0],
      ["M4 Max / 48GB / 2TB", 800],
      ["M4 Max / 128GB / 4TB", 2400],
    ]),
    specs: [
      spec("Display", [
        ["Size", '16.2" Liquid Retina XDR'],
        ["Resolution", "3456 × 2234"],
        ["Refresh", "120Hz ProMotion"],
        ["Brightness", "1600 nits peak HDR"],
      ]),
      spec("Performance", [
        ["Chip", "Apple M4 Max"],
        ["CPU", "16-core"],
        ["GPU", "40-core"],
        ["Memory", "Up to 128GB unified"],
      ]),
      spec("Connectivity", [
        ["Thunderbolt 5", "3 ports"],
        ["Display out", "Up to 4 external"],
        ["Other", "HDMI, SDXC, MagSafe 3"],
        ["Wireless", "Wi-Fi 7, BT 5.3"],
      ]),
      spec("Endurance", [
        ["Battery", "100Wh"],
        ["Video playback", "Up to 24 hours"],
        ["Charging", "140W fast charge"],
        ["Weight", "2.15kg"],
      ]),
    ],
    story: story([
      ["Silicon", "A studio that fits in a bag.", "M4 Max holds its peak clock through a full render queue — the ceiling is the deadline, not the chip.", IMG.silicon],
      ["Display", "Reference, out of the box.", "Liquid Retina XDR with 1600 nits of HDR headroom and a nano-texture option that kills reflection without hazing detail.", IMG.laptopGlow],
      ["Silence", "Twenty-four hours, no fans.", "Efficiency cores handle the everyday, so the machine spends most of its life completely silent.", IMG.laptopDark],
    ]),
    released: "2025-10-30",
    featured: true,
  },
  {
    brand: "Apple",
    name: 'MacBook Air 15" M4',
    category: "laptops",
    descriptor: "Fanless everyday",
    tagline: "Eleven millimetres. Eighteen hours. No fans.",
    description:
      "The M4 in a chassis with nothing to cool. A 15.3-inch Liquid Retina display, two Thunderbolt ports and a full day of battery in 1.5kg.",
    price: 1299,
    images: [IMG.laptopSilver, IMG.laptopWood, IMG.laptopTopDown],
    rating: 4.8,
    reviews: 1730,
    stock: 27,
    features: ["USB-C", "Fast Charge", "AI"],
    colors: [color("Midnight", "#1f232b"), color("Starlight", "#e8e0d5"), color("Silver", "#d8d8da")],
    variants: variants([
      ["M4 / 16GB / 256GB", 0],
      ["M4 / 16GB / 512GB", 200],
      ["M4 / 24GB / 1TB", 600],
    ]),
    specs: [
      spec("Display", [
        ["Size", '15.3" Liquid Retina'],
        ["Resolution", "2880 × 1864"],
        ["Brightness", "500 nits"],
        ["Colour", "P3 wide colour"],
      ]),
      spec("Performance", [
        ["Chip", "Apple M4"],
        ["CPU", "10-core"],
        ["GPU", "10-core"],
        ["Memory", "16GB – 24GB"],
      ]),
      spec("Body", [
        ["Thickness", "11.5mm"],
        ["Weight", "1.51kg"],
        ["Cooling", "Fanless"],
        ["Battery", "Up to 18 hours"],
      ]),
    ],
    released: "2025-03-12",
  },
  {
    brand: "ASUS",
    name: "ROG Zephyrus G16",
    category: "laptops",
    descriptor: "Gaming, dressed down",
    tagline: "An RTX 4090 hidden inside something you'd take to a meeting.",
    description:
      "A 16-inch OLED at 240Hz over an RTX 4090 and Core Ultra 9, in a 1.85kg CNC aluminium chassis that looks nothing like a gaming laptop.",
    price: 2199,
    originalPrice: 2499,
    images: [IMG.laptopGlow, IMG.laptopSpectrum, IMG.gamingDesk],
    rating: 4.7,
    reviews: 611,
    stock: 6,
    badges: ["Sale"],
    features: ["OLED", "240Hz", "RGB", "USB-C", "Fast Charge"],
    colors: [color("Eclipse Grey", "#3a3d42"), color("Platinum White", "#e2e2df")],
    variants: variants([
      ["RTX 4070 / 16GB", 0],
      ["RTX 4080 / 32GB", 500],
      ["RTX 4090 / 32GB", 900],
    ]),
    specs: [
      spec("Display", [
        ["Size", '16" ROG Nebula OLED'],
        ["Resolution", "2560 × 1600"],
        ["Refresh", "240Hz"],
        ["Response", "0.2ms"],
      ]),
      spec("Performance", [
        ["CPU", "Intel Core Ultra 9 185H"],
        ["GPU", "NVIDIA RTX 4090 175W"],
        ["Memory", "32GB LPDDR5X"],
        ["Storage", "2TB PCIe 4.0"],
      ]),
      spec("Thermals", [
        ["Cooling", "Tri-fan vapour chamber"],
        ["Compound", "Liquid metal"],
        ["Noise", "38dB under load"],
        ["Weight", "1.85kg"],
      ]),
    ],
    released: "2025-01-09",
  },
  {
    brand: "Dell",
    name: "XPS 14",
    category: "laptops",
    descriptor: "Minimal computing",
    tagline: "A machined slab with a screen in it.",
    description:
      "Edge-to-edge glass, a capacitive function row and a seamless haptic touchpad. The most reductive Windows laptop currently made.",
    price: 1699,
    images: [IMG.laptopDeskDark, IMG.laptopWood, IMG.laptopColor],
    rating: 4.5,
    reviews: 428,
    stock: 15,
    features: ["OLED", "120Hz", "USB-C", "AI"],
    colors: [color("Graphite", "#3b3b3e"), color("Platinum", "#cfcfd2")],
    variants: variants([
      ["Ultra 7 / 16GB / 512GB", 0],
      ["Ultra 7 / 32GB / 1TB", 400],
    ]),
    specs: [
      spec("Display", [
        ["Size", '14.5" InfinityEdge'],
        ["Technology", "OLED touch"],
        ["Resolution", "3200 × 2000"],
        ["Refresh", "120Hz"],
      ]),
      spec("Performance", [
        ["CPU", "Intel Core Ultra 7"],
        ["GPU", "RTX 4050"],
        ["Memory", "32GB LPDDR5X"],
        ["Storage", "1TB NVMe"],
      ]),
    ],
    released: "2025-04-18",
  },
  {
    brand: "ASUS",
    name: "Zenbook Duo",
    category: "laptops",
    descriptor: "Two screens, one machine",
    tagline: "Lift the keyboard and a second display is waiting.",
    description:
      "Two 14-inch OLED panels in one 1.65kg body. Detach the Bluetooth keyboard and you're working across 28 inches of screen on a train table.",
    price: 1899,
    images: [IMG.laptopColor, IMG.laptopDark, IMG.laptopSpectrum],
    rating: 4.4,
    reviews: 219,
    stock: 4,
    features: ["OLED", "120Hz", "USB-C", "AI"],
    colors: [color("Inkwell Grey", "#33353a")],
    variants: variants([
      ["Ultra 7 / 16GB / 1TB", 0],
      ["Ultra 9 / 32GB / 2TB", 600],
    ]),
    specs: [
      spec("Display", [
        ["Panels", "2 × 14\" 3K OLED"],
        ["Refresh", "120Hz"],
        ["Combined", '19.8" workspace'],
        ["Touch", "Stylus supported"],
      ]),
      spec("Performance", [
        ["CPU", "Intel Core Ultra 9"],
        ["Memory", "32GB"],
        ["Storage", "2TB"],
        ["Weight", "1.65kg"],
      ]),
    ],
    released: "2025-05-30",
  },

  /* --------------------------------- TABLETS ------------------------------ */
  {
    brand: "Apple",
    name: 'iPad Pro 13" M4',
    category: "tablets",
    descriptor: "Tandem OLED",
    tagline: "Five millimetres thick. Two OLED panels deep.",
    description:
      "Ultra Retina XDR stacks two OLED panels to reach 1600 nits without bloom — inside the thinnest product Apple has ever built.",
    price: 1299,
    images: [IMG.tabletPair, IMG.tabletStylus, IMG.tabletHands],
    rating: 4.9,
    reviews: 1042,
    stock: 19,
    badges: ["New"],
    features: ["OLED", "120Hz", "USB-C", "AI", "5G"],
    colors: [color("Space Black", "#2a2a2d"), color("Silver", "#d9d9db")],
    variants: variants([
      ["256GB Wi-Fi", 0],
      ["512GB Wi-Fi", 200],
      ["1TB Wi-Fi + Cellular", 700],
    ]),
    specs: [
      spec("Display", [
        ["Size", '13" Ultra Retina XDR'],
        ["Technology", "Tandem OLED"],
        ["Refresh", "10–120Hz ProMotion"],
        ["Brightness", "1600 nits HDR"],
      ]),
      spec("Performance", [
        ["Chip", "Apple M4"],
        ["CPU", "10-core"],
        ["Memory", "16GB"],
        ["Storage", "256GB – 2TB"],
      ]),
      spec("Body", [
        ["Thickness", "5.1mm"],
        ["Weight", "579g"],
        ["Port", "Thunderbolt / USB 4"],
        ["Stylus", "Apple Pencil Pro"],
      ]),
    ],
    released: "2025-05-15",
    featured: true,
  },
  {
    brand: "Samsung",
    name: "Galaxy Tab S10 Ultra",
    category: "tablets",
    descriptor: "Fourteen inches",
    tagline: "A canvas that stopped pretending to be a phone.",
    description:
      "A 14.6-inch AMOLED with an anti-reflective finish, an S Pen in the box, and a desktop mode that makes the keyboard case feel mandatory.",
    price: 1199,
    images: [IMG.tabletHands, IMG.tabletCasual, IMG.tabletPair],
    rating: 4.6,
    reviews: 487,
    stock: 11,
    features: ["OLED", "120Hz", "5G", "USB-C", "AI"],
    colors: [color("Moonstone Grey", "#7d8085"), color("Platinum Silver", "#c9c9cc")],
    variants: variants([
      ["256GB", 0],
      ["512GB", 180],
      ["1TB", 420],
    ]),
    specs: [
      spec("Display", [
        ["Size", '14.6" Dynamic AMOLED 2X'],
        ["Refresh", "120Hz"],
        ["Finish", "Anti-reflective"],
        ["Resolution", "2960 × 1848"],
      ]),
      spec("Performance", [
        ["Chip", "Dimensity 9300+"],
        ["Memory", "12GB"],
        ["Storage", "256GB – 1TB"],
        ["Stylus", "S Pen included"],
      ]),
    ],
    released: "2025-09-26",
  },
  {
    brand: "Apple",
    name: 'iPad Air 11" M3',
    category: "tablets",
    descriptor: "The everyday one",
    tagline: "The one that ends up on the sofa, the desk and the plane.",
    description:
      "M3 performance and Apple Pencil Pro support at half the flagship's price. For most people this is the correct iPad.",
    price: 599,
    originalPrice: 649,
    images: [IMG.tabletCasual, IMG.tabletStylus],
    rating: 4.8,
    reviews: 2210,
    stock: 38,
    features: ["USB-C", "AI"],
    colors: [color("Blue", "#7d95b5"), color("Purple", "#b0a5c4"), color("Starlight", "#e6ded1")],
    variants: variants([
      ["128GB", 0],
      ["256GB", 100],
      ["512GB", 300],
    ]),
    specs: [
      spec("Display", [
        ["Size", '11" Liquid Retina'],
        ["Resolution", "2360 × 1640"],
        ["Brightness", "500 nits"],
        ["Colour", "P3 wide colour"],
      ]),
      spec("Performance", [
        ["Chip", "Apple M3"],
        ["Memory", "8GB"],
        ["Storage", "128GB – 512GB"],
        ["Stylus", "Apple Pencil Pro"],
      ]),
    ],
    released: "2025-03-12",
  },

  /* ---------------------------------- AUDIO ------------------------------- */
  {
    brand: "Sony",
    name: "WH-1000XM6",
    category: "audio",
    descriptor: "Wireless headphones",
    tagline: "The quietest thing you can put on your head.",
    description:
      "Twelve microphones feeding the QN3 processor, adaptive to cabin pressure and wind. Thirty hours with cancellation on, and a case that finally folds again.",
    price: 449,
    images: [IMG.headphonesDark, IMG.headphonesDesk, IMG.headphonesWhite, IMG.headphonesOnEar],
    rating: 4.9,
    reviews: 4120,
    stock: 22,
    badges: ["Best seller"],
    features: ["Noise Cancelling", "Wireless", "Hi-Res Audio", "Spatial Audio", "Fast Charge", "USB-C"],
    colors: [color("Black", "#1c1c1e"), color("Platinum Silver", "#cfcdc7"), color("Midnight Blue", "#2b3a55")],
    variants: variants([
      ["Standard", 0],
      ["With flight adapter kit", 40],
    ]),
    specs: [
      spec("Acoustics", [
        ["Driver", "30mm carbon fibre"],
        ["Frequency", "4Hz – 40kHz"],
        ["Codecs", "LDAC, AAC, SBC"],
        ["Certification", "Hi-Res Wireless"],
      ]),
      spec("Cancellation", [
        ["Processor", "QN3 HD"],
        ["Microphones", "12"],
        ["Adaptive", "Pressure + wind"],
        ["Modes", "Ambient × 20 steps"],
      ]),
      spec("Endurance", [
        ["Battery, ANC on", "30 hours"],
        ["Battery, ANC off", "40 hours"],
        ["Fast charge", "3 min = 3 hours"],
        ["Weight", "254g"],
      ]),
    ],
    story: story([
      ["Silence", "Subtraction before addition.", "Twelve microphones sample the room 700 times a second. What's left is only what you chose to hear.", IMG.headphonesDark],
      ["Stage", "A room that isn't there.", "360 Reality Audio with head tracking fixes the stage in space while you move through it.", IMG.headphonesDesk],
      ["Comfort", "Thirty hours, forgotten.", "254 grams, distributed across a redesigned band. Most people forget to take them off.", IMG.headphonesWhite],
    ]),
    released: "2025-05-15",
    featured: true,
  },
  {
    brand: "Apple",
    name: "AirPods Max",
    category: "audio",
    descriptor: "Over-ear, machined",
    tagline: "Anodised aluminium, mesh canopy, and computational audio.",
    description:
      "A stainless steel frame under a breathable knit canopy, with an H2 chip running adaptive EQ eighty times a second.",
    price: 549,
    images: [IMG.overEarSilver, IMG.headphonesRose],
    rating: 4.7,
    reviews: 1880,
    stock: 8,
    features: ["Noise Cancelling", "Wireless", "Spatial Audio", "USB-C"],
    colors: [
      color("Starlight", "#e4ddd2"),
      color("Midnight", "#22252b"),
      color("Orange", "#d86a3a"),
      color("Purple", "#9a8fb5"),
    ],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Driver", "40mm dynamic"],
        ["Processing", "Computational audio"],
        ["Spatial", "Dynamic head tracking"],
        ["Chip", "Apple H2"],
      ]),
      spec("Build", [
        ["Frame", "Stainless steel"],
        ["Cups", "Anodised aluminium"],
        ["Canopy", "Breathable knit mesh"],
        ["Weight", "386g"],
      ]),
      spec("Endurance", [
        ["Battery", "20 hours ANC"],
        ["Charging", "USB-C"],
        ["Fast charge", "5 min = 1.5 hours"],
        ["Case", "Smart Case included"],
      ]),
    ],
    released: "2024-09-09",
    featured: true,
  },
  {
    brand: "Bose",
    name: "QuietComfort Ultra",
    category: "audio",
    descriptor: "Immersive audio",
    tagline: "The comfort standard, with a stage added.",
    description:
      "Bose Immersive Audio pushes the mix off your head and into the room in front of you — without the usual spatial smearing.",
    price: 429,
    images: [IMG.headphonesOnEar, IMG.headphonesWhite, IMG.headphonesDesk],
    rating: 4.7,
    reviews: 1560,
    stock: 16,
    features: ["Noise Cancelling", "Wireless", "Spatial Audio", "USB-C"],
    colors: [color("Black", "#191919"), color("White Smoke", "#e9e7e2"), color("Sandstone", "#c8b49a")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Spatial", "Bose Immersive Audio"],
        ["Codecs", "aptX Adaptive, AAC"],
        ["EQ", "3-band adjustable"],
        ["Modes", "Quiet / Aware / Immersion"],
      ]),
      spec("Endurance", [
        ["Battery", "24 hours"],
        ["Immersive mode", "18 hours"],
        ["Fast charge", "15 min = 2.5 hours"],
        ["Weight", "250g"],
      ]),
    ],
    released: "2024-10-01",
  },
  {
    brand: "Apple",
    name: "AirPods Pro 3",
    category: "audio",
    descriptor: "In-ear, adaptive",
    tagline: "Cancellation that adjusts before you notice you needed it.",
    description:
      "Adaptive Audio blends transparency and cancellation continuously, and Conversation Awareness drops the volume the moment you speak.",
    price: 249,
    images: [IMG.budsWhite, IMG.budsCase, IMG.budsCases],
    rating: 4.8,
    reviews: 6340,
    stock: 54,
    badges: ["Best seller"],
    features: ["Noise Cancelling", "Wireless", "Spatial Audio", "Water Resistant", "USB-C"],
    colors: [color("White", "#f2f2f0")],
    variants: variants([
      ["Standard", 0],
      ["With engraving", 0],
    ]),
    specs: [
      spec("Acoustics", [
        ["Chip", "Apple H2"],
        ["Spatial", "Personalised, head-tracked"],
        ["Adaptive", "Audio + Conversation"],
        ["Tips", "4 sizes, incl. XS"],
      ]),
      spec("Endurance", [
        ["Battery", "6 hours ANC"],
        ["With case", "30 hours"],
        ["Case", "USB-C, MagSafe, Find My"],
        ["Rating", "IP54 dust & water"],
      ]),
    ],
    released: "2025-09-20",
  },
  {
    brand: "Sony",
    name: "WF-1000XM5",
    category: "audio",
    descriptor: "True wireless",
    tagline: "Flagship cancellation, shrunk by twenty-five percent.",
    description:
      "Two processors and six microphones inside a bud that finally sits flush. The dynamic driver X reaches lower than anything this size should.",
    price: 299,
    originalPrice: 329,
    images: [IMG.budsCases, IMG.budsCase, IMG.budsWhite],
    rating: 4.6,
    reviews: 2470,
    stock: 30,
    features: ["Noise Cancelling", "Wireless", "Hi-Res Audio", "Water Resistant", "USB-C"],
    colors: [color("Black", "#1b1b1d"), color("Silver", "#dcd9d2")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Driver", "8.4mm Dynamic Driver X"],
        ["Codecs", "LDAC, AAC, SBC"],
        ["Processors", "V2 + QN2e"],
        ["Microphones", "6"],
      ]),
      spec("Endurance", [
        ["Battery", "8 hours ANC"],
        ["With case", "24 hours"],
        ["Fast charge", "3 min = 1 hour"],
        ["Rating", "IPX4"],
      ]),
    ],
    released: "2024-08-01",
  },
  {
    brand: "Bose",
    name: "SoundLink Flex",
    category: "audio",
    descriptor: "Portable speaker",
    tagline: "Waterproof, floatable, and louder than it looks.",
    description:
      "PositionIQ detects orientation and re-tunes the output. Drop it in the pool and it floats, still playing.",
    price: 149,
    images: [IMG.speakerPortable, IMG.homeStack],
    rating: 4.5,
    reviews: 3100,
    stock: 46,
    features: ["Wireless", "Water Resistant", "USB-C"],
    colors: [color("Black", "#1d1d1f"), color("Chilled Lilac", "#c3b7d4"), color("Citrus Yellow", "#e3c04a")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Tuning", "PositionIQ"],
        ["Drivers", "Transducer + passive radiators"],
        ["Pairing", "Stereo or party mode"],
        ["Range", "9m Bluetooth"],
      ]),
      spec("Build", [
        ["Rating", "IP67, floats"],
        ["Battery", "12 hours"],
        ["Weight", "589g"],
        ["Port", "USB-C"],
      ]),
    ],
    released: "2024-06-11",
  },
  {
    brand: "Master & Dynamic",
    name: "MW75",
    category: "audio",
    descriptor: "Leather and glass",
    tagline: "Tempered glass, anodised aluminium, lambskin.",
    description:
      "Materials borrowed from watchmaking, wrapped around 40mm beryllium drivers. The most beautiful pair of headphones currently sold.",
    price: 599,
    images: [IMG.headphonesRetro, IMG.headphonesRose, IMG.headphonesPink],
    rating: 4.6,
    reviews: 412,
    stock: 5,
    badges: ["Design"],
    features: ["Noise Cancelling", "Wireless", "Hi-Res Audio", "USB-C"],
    colors: [color("Black Quartz", "#242424"), color("Gunmetal", "#5b5f63"), color("Silver Metal", "#c2c4c6")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Driver", "40mm beryllium"],
        ["Codecs", "aptX Adaptive, AAC"],
        ["ANC", "Adaptive, 4 modes"],
        ["Microphones", "6"],
      ]),
      spec("Materials", [
        ["Cups", "Tempered glass"],
        ["Frame", "Anodised aluminium"],
        ["Pads", "Lambskin leather"],
        ["Weight", "337g"],
      ]),
    ],
    released: "2024-11-20",
  },
  {
    brand: "Beats",
    name: "Studio Pro",
    category: "audio",
    descriptor: "Studio monitoring",
    tagline: "Tuned flat, then handed to you.",
    description:
      "Custom 40mm drivers with a deliberately neutral response, lossless USB-C audio, and personalised spatial rendering.",
    price: 349,
    originalPrice: 399,
    images: [IMG.headphonesBeats, IMG.headphonesPink, IMG.headphonesYellow],
    rating: 4.4,
    reviews: 1290,
    stock: 21,
    badges: ["Sale"],
    features: ["Noise Cancelling", "Wireless", "Spatial Audio", "USB-C"],
    colors: [color("Black", "#151515"), color("Sandstone", "#cbb7a0"), color("Navy", "#232f45")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Acoustics", [
        ["Driver", "40mm custom"],
        ["Lossless", "USB-C audio"],
        ["Spatial", "Personalised"],
        ["Platform", "iOS + Android"],
      ]),
      spec("Endurance", [
        ["Battery", "40 hours"],
        ["With ANC", "24 hours"],
        ["Fast charge", "10 min = 4 hours"],
        ["Weight", "260g"],
      ]),
    ],
    released: "2024-07-19",
  },

  /* --------------------------------- GAMING ------------------------------- */
  {
    brand: "PlayStation",
    name: "PS5 Pro",
    category: "gaming",
    descriptor: "Console",
    tagline: "Sixty-seven percent more compute units. Same silence.",
    description:
      "Advanced ray tracing and PSSR upscaling deliver 4K at 60fps with the effects left switched on. 2TB of storage as standard.",
    price: 699,
    images: [IMG.consoleWhite, IMG.controllerWhite, IMG.gamingRoom],
    rating: 4.8,
    reviews: 2240,
    stock: 2,
    badges: ["Low stock"],
    features: ["4K", "120Hz", "Wireless", "USB-C"],
    colors: [color("White", "#eeeeec"), color("Midnight Black", "#1a1a1c")],
    variants: variants([
      ["2TB Console", 0],
      ["2TB + Disc Drive", 80],
      ["2TB + Extra DualSense", 70],
    ]),
    specs: [
      spec("Performance", [
        ["GPU", "Custom RDNA, 67% more CUs"],
        ["Upscaling", "PSSR machine learning"],
        ["Ray tracing", "Up to 3× faster"],
        ["Target", "4K / 60fps"],
      ]),
      spec("Storage", [
        ["Capacity", "2TB NVMe"],
        ["Expansion", "M.2 slot"],
        ["Output", "HDMI 2.1, 8K ready"],
        ["Wireless", "Wi-Fi 7"],
      ]),
    ],
    story: story([
      ["Frames", "Latency is the whole game.", "PSSR reconstructs at 4K while the GPU spends its budget on light. Sixty frames, ray tracing on.", IMG.gamingRoom],
      ["Feel", "Every surface, felt.", "DualSense adaptive triggers render tension and texture — a drawn bow feels nothing like a trigger pull.", IMG.controllerWhite],
      ["Silence", "Loud game, quiet machine.", "A redesigned thermal stack keeps the console effectively inaudible from the sofa.", IMG.consoleWhite],
    ]),
    released: "2024-11-07",
    featured: true,
  },
  {
    brand: "Xbox",
    name: "Series X",
    category: "gaming",
    descriptor: "Console",
    tagline: "Twelve teraflops in a monolith.",
    description:
      "A vertical block of compute with Quick Resume across multiple titles and a 1TB custom SSD built for it.",
    price: 499,
    images: [IMG.consoleDark, IMG.controllerHands, IMG.gamingDesk],
    rating: 4.7,
    reviews: 1870,
    stock: 14,
    features: ["4K", "120Hz", "Wireless"],
    colors: [color("Carbon Black", "#161618"), color("Robot White", "#eceae5")],
    variants: variants([
      ["1TB", 0],
      ["2TB Galaxy Black", 100],
    ]),
    specs: [
      spec("Performance", [
        ["GPU", "12 TFLOPS RDNA 2"],
        ["CPU", "8-core Zen 2, 3.8GHz"],
        ["Target", "4K / 120fps"],
        ["Ray tracing", "Hardware accelerated"],
      ]),
      spec("Storage", [
        ["Capacity", "1TB custom NVMe"],
        ["Expansion", "Storage expansion card"],
        ["Feature", "Quick Resume"],
        ["Output", "HDMI 2.1"],
      ]),
    ],
    released: "2024-06-01",
  },
  {
    brand: "Nintendo",
    name: "Switch 2",
    category: "gaming",
    descriptor: "Hybrid console",
    tagline: "Handheld, docked, or handed to someone else.",
    description:
      "A 7.9-inch 120Hz LCD, magnetic Joy-Con and 4K output when docked. The same idea, finally with the hardware to carry it.",
    price: 449,
    images: [IMG.controllerHands, IMG.retroConsoles, IMG.gamingDesk],
    rating: 4.7,
    reviews: 3980,
    stock: 0,
    status: "sold-out",
    features: ["4K", "120Hz", "Wireless", "USB-C"],
    colors: [color("Neon", "#d33a3a", "#2f6fd0"), color("Grey", "#4b4d52")],
    variants: variants([
      ["Console", 0],
      ["Console + Game", 60],
    ]),
    specs: [
      spec("Display", [
        ["Size", '7.9" LCD'],
        ["Refresh", "120Hz VRR"],
        ["Resolution", "1080p handheld"],
        ["Docked", "Up to 4K"],
      ]),
      spec("System", [
        ["Storage", "256GB UFS"],
        ["Controllers", "Magnetic Joy-Con 2"],
        ["Audio", "3D spatial"],
        ["Port", "USB-C ×2"],
      ]),
    ],
    released: "2025-06-05",
  },
  {
    brand: "PlayStation",
    name: "DualSense Edge",
    category: "gaming",
    descriptor: "Pro controller",
    tagline: "Rebuildable, remappable, tournament-legal.",
    description:
      "Swappable stick modules, adjustable trigger travel and on-board profiles you can switch mid-match.",
    price: 199,
    images: [IMG.controllerWhite, IMG.controllerHands],
    rating: 4.5,
    reviews: 940,
    stock: 26,
    features: ["Wireless", "USB-C"],
    colors: [color("White", "#f0efed"), color("Black", "#1d1d1f")],
    variants: variants([
      ["Standard", 0],
      ["With spare stick module", 25],
    ]),
    specs: [
      spec("Control", [
        ["Sticks", "Replaceable modules"],
        ["Triggers", "3-stage travel"],
        ["Back buttons", "2, interchangeable"],
        ["Profiles", "4 on-board"],
      ]),
      spec("Feedback", [
        ["Haptics", "Adaptive triggers"],
        ["Battery", "6 hours"],
        ["Connection", "Wireless or braided USB-C"],
        ["Case", "Carrying case included"],
      ]),
    ],
    released: "2024-02-14",
  },
  {
    brand: "ASUS",
    name: "ROG Azoth",
    category: "gaming",
    descriptor: "Mechanical keyboard",
    tagline: "Gasket mounted, lubed from the factory, hot-swappable.",
    description:
      "A 75% enthusiast board with three-layer dampening, tri-mode connectivity and an OLED control display.",
    price: 249,
    images: [IMG.gamingKeyboard, IMG.keycaps, IMG.gamingDesk],
    rating: 4.8,
    reviews: 620,
    stock: 13,
    badges: ["Enthusiast"],
    features: ["Mechanical", "RGB", "Wireless", "USB-C"],
    colors: [color("Black", "#1b1b1d"), color("White", "#eae8e3")],
    variants: variants([
      ["ROG NX Red", 0],
      ["ROG NX Brown", 0],
      ["ROG NX Snow", 10],
    ]),
    specs: [
      spec("Build", [
        ["Layout", "75%"],
        ["Mount", "Gasket, 3-layer dampening"],
        ["Switches", "Hot-swappable, pre-lubed"],
        ["Keycaps", "PBT double-shot"],
      ]),
      spec("Connectivity", [
        ["Modes", "2.4GHz / BT / USB-C"],
        ["Polling", "1000Hz"],
        ["Battery", "2000 hours"],
        ["Display", "OLED control panel"],
      ]),
    ],
    released: "2025-02-20",
  },

  /* --------------------------------- CAMERAS ------------------------------ */
  {
    brand: "Canon",
    name: "EOS R5 Mark II",
    category: "cameras",
    descriptor: "Full-frame mirrorless",
    tagline: "Forty-five megapixels, stacked and stabilised.",
    description:
      "A stacked back-illuminated sensor with eye-control AF, 30fps electronic bursts and 8K RAW internally.",
    price: 4299,
    images: [IMG.dslrWhite, IMG.dslrLenses],
    rating: 4.9,
    reviews: 386,
    stock: 4,
    badges: ["Pro"],
    features: ["8K", "4K", "Water Resistant", "USB-C"],
    colors: [color("Black", "#141416")],
    variants: variants([
      ["Body only", 0],
      ["With RF 24-105mm f/4L", 1100],
    ]),
    specs: [
      spec("Sensor", [
        ["Type", "45MP stacked BSI CMOS"],
        ["ISO", "100 – 51200"],
        ["Stabilisation", "8 stops IBIS"],
        ["Shutter", "1/32000s electronic"],
      ]),
      spec("Autofocus", [
        ["System", "Dual Pixel CMOS AF II"],
        ["Points", "1053 zones"],
        ["Detection", "Eye control + subject AI"],
        ["Burst", "30fps electronic"],
      ]),
      spec("Video", [
        ["Internal", "8K60 RAW"],
        ["Oversampled", "4K120"],
        ["Profile", "Canon Log 2"],
        ["Media", "CFexpress B + SD UHS-II"],
      ]),
    ],
    story: story([
      ["Sensor", "Light, faithfully recorded.", "A stacked 45MP sensor reads out fast enough to make rolling shutter a historical problem.", IMG.dslrWhite],
      ["Focus", "It finds the eye first.", "Eye-control AF places the point where you're already looking, then subject detection keeps it there.", IMG.dslrLenses],
      ["Body", "Made to be used.", "Weather sealing, a deep grip and dual card slots. Built for the eleventh hour of a shoot.", IMG.silicon],
    ]),
    released: "2025-08-01",
    featured: true,
  },
  {
    brand: "Sony",
    name: "Alpha 7 V",
    category: "cameras",
    descriptor: "Full-frame hybrid",
    tagline: "The all-rounder that keeps ending the argument.",
    description:
      "33MP with a partially stacked readout, AI subject recognition on a dedicated processor, and 4K60 from a full-width crop.",
    price: 2799,
    images: [IMG.dslrLenses, IMG.silicon],
    rating: 4.8,
    reviews: 512,
    stock: 9,
    features: ["4K", "AI", "Water Resistant", "USB-C"],
    colors: [color("Black", "#131315")],
    variants: variants([
      ["Body only", 0],
      ["With FE 28-70mm", 500],
    ]),
    specs: [
      spec("Sensor", [
        ["Type", "33MP Exmor R CMOS"],
        ["ISO", "50 – 204800"],
        ["Stabilisation", "8 stops IBIS"],
        ["Burst", "10fps mechanical"],
      ]),
      spec("Autofocus", [
        ["Points", "759 phase detect"],
        ["Processor", "Dedicated AI unit"],
        ["Subjects", "Human, animal, bird, vehicle"],
        ["Coverage", "94%"],
      ]),
    ],
    released: "2025-04-10",
  },
  {
    brand: "DJI",
    name: "Air 3S",
    category: "cameras",
    descriptor: "Aerial camera",
    tagline: "Two focal lengths, forty-five minutes of air.",
    description:
      "A 1-inch wide sensor paired with a 70mm medium tele, omnidirectional sensing and LiDAR for returning home in the dark.",
    price: 1099,
    images: [IMG.drone, IMG.dslrLenses],
    rating: 4.7,
    reviews: 744,
    stock: 17,
    badges: ["New"],
    features: ["4K", "AI", "USB-C", "Wireless"],
    colors: [color("Grey", "#a8a8a5")],
    variants: variants([
      ["Standard", 0],
      ["Fly More Combo", 350],
    ]),
    specs: [
      spec("Imaging", [
        ["Wide", '1" CMOS, 24mm'],
        ["Tele", "1/1.3\" CMOS, 70mm"],
        ["Video", "4K120 HDR"],
        ["Profile", "10-bit D-Log M"],
      ]),
      spec("Flight", [
        ["Endurance", "45 minutes"],
        ["Sensing", "Omnidirectional + LiDAR"],
        ["Transmission", "O4, 20km"],
        ["Weight", "724g"],
      ]),
    ],
    released: "2025-10-15",
  },
  {
    brand: "Polaroid",
    name: "I-2",
    category: "cameras",
    descriptor: "Instant camera",
    tagline: "A LiDAR-focused lens on a chemical process.",
    description:
      "Continuous autofocus via LiDAR in front of a three-element lens, with full manual control over an instant film stock.",
    price: 599,
    images: [IMG.instantCamera, IMG.flatlayDesk],
    rating: 4.3,
    reviews: 268,
    stock: 7,
    features: ["USB-C", "Wireless"],
    colors: [color("Black", "#1a1a1c"), color("White", "#ececea")],
    variants: variants([
      ["Camera", 0],
      ["Camera + 5 film packs", 90],
    ]),
    specs: [
      spec("Optics", [
        ["Lens", "3-element, continuous AF"],
        ["Focus", "LiDAR ranging"],
        ["Aperture", "ƒ/8 – ƒ/64"],
        ["Viewfinder", "Optical"],
      ]),
      spec("Control", [
        ["Modes", "Auto, aperture, shutter, manual"],
        ["Film", "i-Type, 600"],
        ["Connection", "Bluetooth app"],
        ["Power", "USB-C rechargeable"],
      ]),
    ],
    released: "2024-09-05",
  },

  /* ------------------------------- SMART HOME ----------------------------- */
  {
    brand: "Sonos",
    name: "Era 300",
    category: "smart-home",
    descriptor: "Spatial speaker",
    tagline: "Six drivers, aimed in every direction but forwards.",
    description:
      "An hourglass body housing six drivers pointed left, right, up and forward — built specifically for Dolby Atmos music.",
    price: 449,
    images: [IMG.speakerFabric, IMG.homeStack, IMG.miniSpeaker],
    rating: 4.6,
    reviews: 830,
    stock: 20,
    features: ["Spatial Audio", "Wireless", "Hi-Res Audio", "USB-C"],
    colors: [color("Black", "#1c1c1e"), color("White", "#f0efec")],
    variants: variants([
      ["Single", 0],
      ["Stereo pair", 420],
    ]),
    specs: [
      spec("Acoustics", [
        ["Drivers", "4 tweeters, 2 woofers"],
        ["Format", "Dolby Atmos music"],
        ["Tuning", "Trueplay room correction"],
        ["Amplifiers", "6 class-D"],
      ]),
      spec("Connectivity", [
        ["Wireless", "Wi-Fi 6, Bluetooth 5.0"],
        ["Line in", "USB-C adapter"],
        ["Voice", "Sonos Voice, Alexa"],
        ["Multiroom", "Full Sonos system"],
      ]),
    ],
    released: "2024-03-28",
  },
  {
    brand: "Google",
    name: "Nest Hub Max",
    category: "smart-home",
    descriptor: "Display + speaker",
    tagline: "The screen that runs the house, then disappears.",
    description:
      "A 10-inch display with ambient sensing that dims to a photo frame, plus on-device Face Match for personalised results.",
    price: 229,
    images: [IMG.miniSpeaker, IMG.homeStack],
    rating: 4.4,
    reviews: 1420,
    stock: 33,
    features: ["Wireless", "AI"],
    colors: [color("Charcoal", "#3a3a3c"), color("Chalk", "#e8e6e1")],
    variants: variants([["Standard", 0]]),
    specs: [
      spec("Display", [
        ["Size", '10" touchscreen'],
        ["Ambient", "Auto colour + brightness"],
        ["Camera", "6.5MP, physical shutter"],
        ["Recognition", "On-device Face Match"],
      ]),
      spec("Audio", [
        ["Speakers", "Stereo tweeters + woofer"],
        ["Microphones", "Far-field array"],
        ["Casting", "Chromecast built in"],
        ["Home", "Matter + Thread"],
      ]),
    ],
    released: "2024-05-10",
  },
  {
    brand: "Amazon",
    name: "Echo Studio",
    category: "smart-home",
    descriptor: "Spatial speaker",
    tagline: "Room-filling, without the room-filling footprint.",
    description:
      "Spatial audio processing and adaptive tuning that measures the acoustics of the room it's placed in, then corrects for them.",
    price: 199,
    originalPrice: 229,
    images: [IMG.puckSpeaker, IMG.speakerFabric],
    rating: 4.3,
    reviews: 2680,
    stock: 41,
    badges: ["Sale"],
    features: ["Spatial Audio", "Wireless"],
    colors: [color("Charcoal", "#333335"), color("Glacier White", "#eeeceb")],
    variants: variants([
      ["Single", 0],
      ["Stereo pair", 180],
    ]),
    specs: [
      spec("Acoustics", [
        ["Processing", "Spatial audio"],
        ["Tuning", "Adaptive room sensing"],
        ["Formats", "Dolby Atmos"],
        ["Home", "Zigbee + Matter hub"],
      ]),
    ],
    released: "2024-10-02",
  },

  /* ------------------------------ ACCESSORIES ----------------------------- */
  {
    brand: "Apple",
    name: "Watch Ultra 3",
    category: "accessories",
    descriptor: "Titanium, 49mm",
    tagline: "Rated for depths most people will never visit.",
    description:
      "A 3000-nit display on a titanium case, with dual-frequency GPS, 100m water resistance and a 36-hour battery.",
    price: 799,
    images: [IMG.watchBlack, IMG.watchDisplay, IMG.watchWrist],
    rating: 4.8,
    reviews: 1560,
    stock: 10,
    badges: ["New"],
    features: ["Titanium", "Water Resistant", "AI", "Wireless", "USB-C"],
    colors: [color("Natural Titanium", "#b5afa4"), color("Black Titanium", "#2b2b2e")],
    variants: variants([
      ["Ocean Band", 0],
      ["Alpine Loop", 0],
      ["Trail Loop", 0],
      ["Titanium Milanese", 200],
    ]),
    specs: [
      spec("Display", [
        ["Size", "49mm"],
        ["Brightness", "3000 nits"],
        ["Always on", "Yes, LTPO3"],
        ["Glass", "Flat sapphire"],
      ]),
      spec("Endurance", [
        ["Battery", "36 hours"],
        ["Low power", "72 hours"],
        ["Water", "100m, EN13319"],
        ["Case", "Grade-5 titanium"],
      ]),
      spec("Sensors", [
        ["GPS", "Dual frequency L1 + L5"],
        ["Health", "ECG, SpO₂, temperature"],
        ["Depth", "To 40m"],
        ["Siren", "86 decibels"],
      ]),
    ],
    released: "2025-09-20",
  },
  {
    brand: "Apple",
    name: "Watch Series 10",
    category: "accessories",
    descriptor: "Aluminium, 46mm",
    tagline: "The thinnest one, with the biggest display.",
    description:
      "A wide-angle OLED that stays legible from an angle, in the thinnest Apple Watch case yet.",
    price: 399,
    images: [IMG.watchWhite, IMG.watchWrist, IMG.watchDisplay],
    rating: 4.7,
    reviews: 2940,
    stock: 29,
    features: ["Water Resistant", "AI", "Wireless", "Fast Charge"],
    colors: [color("Jet Black", "#1c1c1e"), color("Rose Gold", "#d9b3a5"), color("Silver", "#dcdcde")],
    variants: variants([
      ["42mm GPS", 0],
      ["46mm GPS", 30],
      ["46mm GPS + Cellular", 130],
    ]),
    specs: [
      spec("Display", [
        ["Technology", "Wide-angle OLED"],
        ["Always on", "Yes, 1Hz"],
        ["Brightness", "2000 nits"],
        ["Case", "9.7mm thin"],
      ]),
      spec("Health", [
        ["Sensors", "ECG, SpO₂, temperature"],
        ["Sleep", "Apnoea notifications"],
        ["Water", "50m, depth to 6m"],
        ["Charging", "80% in 30 minutes"],
      ]),
    ],
    released: "2025-09-20",
  },
  {
    brand: "Logitech",
    name: "MX Master 4",
    category: "accessories",
    descriptor: "Precision mouse",
    tagline: "Eight thousand DPI, and a wheel worth the price alone.",
    description:
      "MagSpeed electromagnetic scrolling, 8K DPI tracking on glass, and a shape refined over four generations.",
    price: 119,
    images: [IMG.mouseBlack, IMG.mouseWhite, IMG.flatlayDesk],
    rating: 4.8,
    reviews: 5240,
    stock: 62,
    badges: ["Best seller"],
    features: ["Wireless", "USB-C", "Fast Charge"],
    colors: [color("Graphite", "#3a3a3d"), color("Pale Grey", "#d5d3ce")],
    variants: variants([
      ["Standard", 0],
      ["For Mac", 0],
    ]),
    specs: [
      spec("Tracking", [
        ["Sensor", "Darkfield, 8000 DPI"],
        ["Surfaces", "Any, including glass"],
        ["Buttons", "7 customisable"],
        ["Scroll", "MagSpeed electromagnetic"],
      ]),
      spec("Connectivity", [
        ["Devices", "3, Easy-Switch"],
        ["Modes", "Bolt receiver / Bluetooth"],
        ["Battery", "70 days"],
        ["Charging", "1 min = 3 hours"],
      ]),
    ],
    released: "2025-07-08",
  },
  {
    brand: "Apple",
    name: "Magic Keyboard",
    category: "accessories",
    descriptor: "Low-profile, Touch ID",
    tagline: "Scissor mechanism, one millimetre of travel, Touch ID.",
    description:
      "An aluminium body with a rechargeable month-long battery and Touch ID that authenticates the Mac it's paired to.",
    price: 149,
    images: [IMG.keyboardSlim, IMG.flatlayApple, IMG.flatlayDesk],
    rating: 4.5,
    reviews: 1830,
    stock: 35,
    features: ["Wireless", "USB-C"],
    colors: [color("Silver", "#dedee0"), color("Space Black", "#2a2a2d")],
    variants: variants([
      ["Compact", 0],
      ["With numeric keypad", 30],
    ]),
    specs: [
      spec("Build", [
        ["Mechanism", "Scissor switch"],
        ["Travel", "1mm"],
        ["Body", "Aluminium"],
        ["Security", "Touch ID"],
      ]),
      spec("Power", [
        ["Battery", "About one month"],
        ["Charging", "USB-C"],
        ["Pairing", "Automatic"],
        ["Layouts", "Multiple"],
      ]),
    ],
    released: "2024-11-08",
  },
]);

/* ---------------------------------------------------------------------------
   Derived collections & lookups
--------------------------------------------------------------------------- */

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export const FEATURES = Array.from(new Set(PRODUCTS.flatMap((p) => p.features))).sort();

export const PRICE_CEILING = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 100) * 100;

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export const FEATURED = PRODUCTS.filter((p) => p.featured);

export const NEW_ARRIVALS = [...PRODUCTS]
  .sort((a, b) => +new Date(b.released) - +new Date(a.released))
  .slice(0, 8);

export const ON_SALE = PRODUCTS.filter((p) => p.originalPrice);

export function relatedTo(product: Product, count = 4) {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const sameBrand = PRODUCTS.filter(
    (p) => p.id !== product.id && p.brand === product.brand && p.category !== product.category,
  );
  return [...sameCategory, ...sameBrand].slice(0, count);
}

export const SUGGESTED_SEARCHES = [
  "iPhone",
  "MacBook",
  "Sony headphones",
  "Gaming",
  "Cameras",
  "AirPods",
];

/** Small, forgiving matcher — the search overlay should never feel strict. */
export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return PRODUCTS.map((p) => {
    const haystack = [p.brand, p.name, p.descriptor, p.category, ...p.features]
      .join(" ")
      .toLowerCase();
    const score = terms.reduce((acc, t) => {
      if (p.brand.toLowerCase().startsWith(t)) return acc + 4;
      if (p.name.toLowerCase().includes(t)) return acc + 3;
      if (haystack.includes(t)) return acc + 1;
      return acc;
    }, 0);
    return { product: p, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .map((r) => r.product);
}
