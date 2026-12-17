import wrench from "@/assets/tool-wrench.webp.asset.json";
import hammer from "@/assets/tool-hammer.webp.asset.json";
import pliers from "@/assets/tool-pliers.webp.asset.json";
import roller from "@/assets/tool-roller.webp.asset.json";
import tape from "@/assets/tool-tape.webp.asset.json";
import drill from "@/assets/tool-drill.webp.asset.json";
import screwdriver from "@/assets/tool-screwdriver.webp.asset.json";
import level from "@/assets/tool-level.webp.asset.json";
import svcPlumbing from "@/assets/svc-plumbing.webp.asset.json";
import svcElectrical from "@/assets/svc-electrical.webp.asset.json";
import svcCarpentry from "@/assets/svc-carpentry.webp.asset.json";
import svcPainting from "@/assets/svc-painting.webp.asset.json";
import svcBath from "@/assets/svc-bath.webp.asset.json";
import svcBasin from "@/assets/svc-basin.webp.asset.json";

export const SITE = {
  brand: "PLYFIX",
  tagline: "Need it fixed? Call PLYFIX.",
  phone: "+91 8979542600",
  phoneHref: "tel:+918979542600",
  whatsapp: "918979542600",
  email: "support@plyfix.in",
  address: "Kavi Nagar, Ghaziabad, Uttar Pradesh, 201002",
  area: "Kavi Nagar and areas within 5–10 km in Ghaziabad",
  live: "https://www.plyfix.in",
  book: "https://www.plyfix.in/our-services",
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Services", target: "#services" },
  { label: "Why PLYFIX", target: "#why" },
  { label: "How it works", target: "#how" },
  { label: "Service area", target: "#area" },
  { label: "FAQ", target: "#faq" },
] as const;

export type Tool = { key: string; src: string; trade: string; line: string };

/** Order is the order the tools leave the box and sit around the ring. */
export const TOOLS: Tool[] = [
  { key: "wrench", src: wrench.url, trade: "Plumbing", line: "Taps, toilets, basins and leaks" },
  { key: "drill", src: drill.url, trade: "Installation", line: "Appliances and bath accessories" },
  { key: "pliers", src: pliers.url, trade: "Electrical", line: "Wiring, switches and fittings" },
  { key: "tape", src: tape.url, trade: "Measured right", line: "The exact job, priced before you book" },
  { key: "hammer", src: hammer.url, trade: "Carpentry", line: "Doors, hinges and furniture fixes" },
  { key: "level", src: level.url, trade: "Tested", line: "Checked with you before we close the job" },
  { key: "roller", src: roller.url, trade: "Painting", line: "Walls, seepage and fresh coats" },
  { key: "screwdriver", src: screwdriver.url, trade: "Repairs", line: "Small fixes, done properly" },
];

export type Service = { name: string; kicker: string; text: string; img: string; href: string };

export const SERVICES: Service[] = [
  {
    name: "Plumbers",
    kicker: "Trade 01",
    text: "Taps, toilets, basins, drainage, tanks and motors.",
    img: svcPlumbing.url,
    href: `${SITE.live}/our-services/plumbers`,
  },
  {
    name: "Electricians",
    kicker: "Trade 02",
    text: "Wiring, switchboards, lights and fittings.",
    img: svcElectrical.url,
    href: `${SITE.live}/our-services/electrician`,
  },
  {
    name: "Carpenters",
    kicker: "Trade 03",
    text: "Doors, hinges, locks and furniture repair.",
    img: svcCarpentry.url,
    href: `${SITE.live}/our-services/carpenters`,
  },
  {
    name: "Painters",
    kicker: "Trade 04",
    text: "Fresh coats, touch-ups and seepage care.",
    img: svcPainting.url,
    href: `${SITE.live}/our-services/painters`,
  },
  {
    name: "Bath & Shower",
    kicker: "Plumbing",
    text: "Showers, mixers and bath accessories fitted.",
    img: svcBath.url,
    href: `${SITE.live}/our-services/plumbers`,
  },
  {
    name: "Basin & Drainage",
    kicker: "Plumbing",
    text: "Slow basins, blockages and leaking traps.",
    img: svcBasin.url,
    href: `${SITE.live}/our-services/plumbers`,
  },
];

export const WHY = {
  eyebrow: "Why PLYFIX",
  title: ["Verified experts.", "Listed prices.", "Pay after service."],
  text: "PLYFIX is a local home-repair service from Kavi Nagar, Ghaziabad. We book, assign and follow up every job ourselves, so you deal with one accountable team instead of a phone number from a wall poster.",
  points: [
    "Trained, background-checked professionals",
    "Prices shown before you book — no hidden charges",
    "Your one-time code (OTP) is needed to close the job",
    "Service warranty on selected repairs and installations",
  ],
  stats: [
    { value: "Upfront", label: "Prices listed before you book" },
    { value: "Verified", label: "Background-checked experts" },
    { value: "OTP", label: "Job closes only with your code" },
    { value: "After", label: "Pay when the job is done" },
  ],
};

export const STEPS = [
  { title: "Book a service", text: "Pick the exact job, enter your address and choose a time — or call us." },
  { title: "Expert assigned", text: "A verified PLYFIX partner near you accepts the job and comes at the chosen time." },
  { title: "Job done right", text: "The expert repairs, installs or replaces, then tests everything with you." },
  { title: "Confirm & pay", text: "Share your PLYFIX OTP to close the job and pay after the work is done." },
];

export const FAQS = [
  {
    q: "Which areas does PLYFIX serve?",
    a: "PLYFIX serves Kavi Nagar and areas within 5–10 km in Ghaziabad. Enter your 6-digit PIN code on the website to check your address instantly. If we do not serve it yet, you can join the waitlist.",
  },
  {
    q: "How do I book a PLYFIX expert?",
    a: "Choose a service on the website, sign in with your mobile number, enter your address and pick a time. You can also call or WhatsApp +91 8979542600 and we will book it for you.",
  },
  {
    q: "When do I pay?",
    a: "You pay after the job is complete. Cash on service is available, and online payment where it is shown at checkout.",
  },
  {
    q: "Are the prices fixed?",
    a: "Each bookable service shows its price before you book. If the expert finds that extra parts or extra work are needed, they explain it and agree it with you before starting.",
  },
  {
    q: "How do I know the technician is genuine?",
    a: "Every PLYFIX partner is verified before they can take jobs, and a job can only be marked complete with your personal PLYFIX OTP, which is sent to you — never shown to the technician.",
  },
  {
    q: "Do you give a warranty?",
    a: "Yes, a service warranty applies to selected repairs and installations. The warranty for your job is explained when you book.",
  },
];

export const LEGAL = [
  { label: "Privacy policy", href: `${SITE.live}/privacy-policy` },
  { label: "Terms & conditions", href: `${SITE.live}/terms-and-conditions` },
  { label: "Refund & cancellation", href: `${SITE.live}/refund-cancellation` },
  { label: "Shipping & delivery", href: `${SITE.live}/shipping-delivery` },
];
