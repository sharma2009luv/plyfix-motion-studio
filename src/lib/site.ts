import wrench from "@/assets/tool-wrench.webp.asset.json";
import hammer from "@/assets/tool-hammer.webp.asset.json";
import pliers from "@/assets/tool-pliers.webp.asset.json";
import tape from "@/assets/tool-tape.webp.asset.json";
import drill from "@/assets/tool-drill.webp.asset.json";
import screwdriver from "@/assets/tool-screwdriver.webp.asset.json";
import svcPlumbing from "@/assets/svc-plumbing.webp.asset.json";
import svcElectrical from "@/assets/svc-electrical.webp.asset.json";
import svcCarpentry from "@/assets/svc-carpentry.webp.asset.json";
import svcPainting from "@/assets/svc-painting.webp.asset.json";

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
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export type Tool = { key: string; src: string; trade: string; line: string };

/** Order is the order the tools leave the box and sit around the ring. */
export const TOOLS: Tool[] = [
  { key: "wrench", src: wrench.url, trade: "Plumbing", line: "Taps, toilets, basins and leaks" },
  { key: "pliers", src: pliers.url, trade: "Electrical", line: "Switches, sockets, MCBs and wiring" },
  { key: "hammer", src: hammer.url, trade: "Carpentry", line: "Doors, hinges, locks and furniture" },
  { key: "drill", src: drill.url, trade: "Installation", line: "Fans, lights, shelves and accessories" },
  { key: "screwdriver", src: screwdriver.url, trade: "Repairs", line: "Small fixes, done properly" },
  { key: "tape", src: tape.url, trade: "Measured right", line: "The exact job, priced before you book" },
];

export type Service = {
  slug: string;
  name: string;
  kicker: string;
  text: string;
  img: string;
  /** Booking page for this trade on the live site. */
  href: string;
  title: string;
  intro: string;
  about: string;
  jobs: { title: string; text: string }[];
  menu?: { name: string; from: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "plumbers",
    name: "Plumbers",
    kicker: "Trade 01",
    text: "Taps, toilets, basins, drainage, tanks and motors.",
    img: svcPlumbing.url,
    href: `${SITE.live}/our-services/plumbers`,
    title: "Plumber in Ghaziabad",
    intro:
      "Repairs, installations and replacements for taps, toilets, basins, drains, tanks and motors — by verified PLYFIX plumbers.",
    about:
      "A PLYFIX plumber repairs, installs and replaces the water fittings in your home. You choose the exact job online, see its price first, and pay after the work is done.",
    jobs: [
      { title: "Leaking taps & mixers", text: "Worn washers, cartridges and loose connections." },
      { title: "Toilet & flush issues", text: "Running cisterns, weak flush and leaking seals." },
      { title: "Blocked drains", text: "Basins, sinks, floor traps and bathroom lines." },
      { title: "Pipe leaks", text: "Leaking joints, connections and concealed lines." },
      { title: "Water tank & motor", text: "Tank fittings, float valves and motor problems." },
      { title: "New fittings", text: "Basins, sinks, showers and bath accessories installed." },
    ],
    menu: [
      { name: "Tap & mixer", from: "₹49" },
      { name: "Toilet", from: "₹119" },
      { name: "Basin & sink", from: "₹89" },
      { name: "Bath & shower", from: "₹99" },
      { name: "Bath accessories", from: "₹69" },
      { name: "Drainage & blockage", from: "₹99" },
      { name: "Appliance connection", from: "₹99" },
      { name: "Valves & connection", from: "₹99" },
      { name: "Water tank & motor", from: "₹99" },
      { name: "Plumber consultation", from: "₹19" },
    ],
  },
  {
    slug: "electricians",
    name: "Electricians",
    kicker: "Trade 02",
    text: "Switches, sockets, fans, lights, MCBs and wiring.",
    img: svcElectrical.url,
    href: `${SITE.live}/our-services/electrician`,
    title: "Electrician in Ghaziabad",
    intro: "Safe repairs and installations for switches, sockets, fans, lights, MCBs and household wiring.",
    about:
      "A PLYFIX electrician fixes and installs the electrical points in your home. Warm switches, sparking sockets and MCBs that keep tripping should be checked by an electrician rather than repaired yourself.",
    jobs: [
      { title: "Switches & sockets", text: "Loose, burnt or sparking points replaced." },
      { title: "Fans & lights", text: "Ceiling fans, exhaust fans and fittings installed." },
      { title: "MCB tripping", text: "Overloads and faults found and fixed." },
      { title: "Wiring faults", text: "Loose connections and damaged wiring repaired." },
    ],
  },
  {
    slug: "carpenters",
    name: "Carpenters",
    kicker: "Trade 03",
    text: "Doors, hinges, locks and furniture repair.",
    img: svcCarpentry.url,
    href: `${SITE.live}/our-services/carpenters`,
    title: "Carpenter in Ghaziabad",
    intro: "Door and window repairs, hinges, locks, furniture fixes and fittings by verified carpenters.",
    about:
      "A PLYFIX carpenter repairs and fits woodwork in your home: doors that stick or will not lock, loose hinges and handles, drawer channels, furniture repairs and the fitting of shelves, curtain rods and accessories.",
    jobs: [
      { title: "Doors & windows", text: "Sticking, sagging or misaligned doors adjusted." },
      { title: "Locks & hinges", text: "Worn hinges, handles and locks replaced." },
      { title: "Furniture repair", text: "Loose joints, drawers and channels fixed." },
      { title: "Fittings", text: "Shelves, curtain rods and accessories installed." },
    ],
  },
  {
    slug: "painters",
    name: "Painters",
    kicker: "Trade 04",
    text: "Room painting, touch-ups and damp-wall care.",
    img: svcPainting.url,
    href: `${SITE.live}/our-services/painters`,
    title: "Painter in Ghaziabad",
    intro: "Room painting, touch-ups and wall preparation — with leaks and damp fixed first so the paint lasts.",
    about:
      "A PLYFIX painter prepares and paints interior walls and ceilings: scraping loose paint, filling cracks, priming and finishing. Where a wall is damp, we check for plumbing leaks first, because paint over a wet wall peels within months.",
    jobs: [
      { title: "Room painting", text: "Walls and ceilings prepared and painted." },
      { title: "Touch-ups", text: "Patches, marks and small areas repainted." },
      { title: "Damp walls", text: "Source fixed, wall repaired, then painted." },
      { title: "Wood & metal", text: "Doors, grills and railings repainted." },
    ],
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

export type FaqItem = { q: string; a: string };

export const SERVICES_FAQS: FaqItem[] = [
  {
    q: "How do I choose the right service?",
    a: "Open the trade (for example Plumbers), then the category that matches the problem, such as “Basin & sink”. Each job shows what it covers and its price. If you are unsure, call or WhatsApp +91 8979542600 with a photo and we will tell you what to book.",
  },
  {
    q: "Is the listed price the final price?",
    a: "The listed price covers the work described for that job. If the expert finds that extra parts or extra work are needed, they explain it and agree it with you before starting.",
  },
  {
    q: "Can I book more than one service in one visit?",
    a: "Yes. Book each job you need, or call us and we will arrange them in one visit where possible.",
  },
  {
    q: "My problem is not listed. What should I do?",
    a: "Send us a call-back request or WhatsApp a photo of the problem. Our team will tell you the right service and price.",
  },
];

export const ABOUT = {
  headline: ["Fixing homes,", "one pin code", "at a time."],
  lead: "We started PLYFIX to solve a simple problem: finding genuine spare parts and reliable professionals should not be a hassle. We bring transparency, speed and trust to your doorstep.",
  storyTitle: ["A neighbourhood", "home-repair service", "you can hold accountable"],
  story: [
    "PLYFIX began in Kavi Nagar, Ghaziabad, with plumbing — the repairs every home needs and few people know who to call for. Instead of a list of phone numbers, PLYFIX gives you a fixed menu of jobs with listed prices, a verified local partner for every booking, and one team that follows the job from booking to completion.",
    "We grow one area at a time, so that every new PIN code gets the same quick response and the same standard of work.",
  ],
  pillars: [
    {
      title: "Our Mission",
      text: "To organise the fragmented local hardware and home-service market, giving every home immediate access to authentic products and standardised, professional installation.",
    },
    {
      title: "Our Promise",
      text: "No hidden charges, no fake parts and no endless waiting. We vet our partners and stand by the quality of every job and product on our platform.",
    },
  ],
  values: [
    { title: "Verified professionals", text: "Partners are checked before they take PLYFIX jobs." },
    { title: "Transparent pricing", text: "Prices are listed before you book." },
    { title: "Genuine parts", text: "Branded, long-lasting products only." },
    { title: "Accountability", text: "Your OTP is needed to close a job; our team follows up." },
  ],
};

export const ABOUT_FAQS: FaqItem[] = [
  {
    q: "What is PLYFIX?",
    a: "PLYFIX is a home-repair and installation service based in Kavi Nagar, Ghaziabad. You book an exact job at a listed price and a verified local expert completes it at your home. You pay after the work is done.",
  },
  {
    q: "Where is PLYFIX based?",
    a: "We are based in Kavi Nagar, Ghaziabad, Uttar Pradesh, 201002 and serve Kavi Nagar and areas within 5–10 km in Ghaziabad.",
  },
  {
    q: "How are PLYFIX partners verified?",
    a: "Every partner registers with their details and profession, and the PLYFIX team approves them before they can take jobs. Partners who do not meet our standards are deactivated.",
  },
  {
    q: "How can I become a PLYFIX partner?",
    a: "Plumbers, electricians, carpenters and painters can apply on the Become a partner page on plyfix.in. Our team reviews every application.",
  },
];

export const CONTACT = {
  headline: ["Let's talk", "about your", "repair"],
  lead: "Call, WhatsApp or send a message — our team will get back to you quickly.",
  services: ["Plumbing", "Electrical", "Carpentry", "Painting", "Installation", "Something else"],
};

export const CONTACT_FAQS: FaqItem[] = [
  {
    q: "What is the fastest way to reach PLYFIX?",
    a: "Call +91 8979542600 or message us on WhatsApp. You can also send the form on this page and we will call you back.",
  },
  {
    q: "Can I book a service over the phone?",
    a: "Yes. Call +91 8979542600 and our team will book the job for you, confirm the price and choose a time with you.",
  },
  {
    q: "Can I send photos of the problem?",
    a: "Yes — WhatsApp a photo or short video. It helps us send the right expert with the right parts.",
  },
  {
    q: "Do you serve my area?",
    a: "We serve Kavi Nagar and areas within 5–10 km in Ghaziabad. Enter your PIN code on the home page to check your address.",
  },
];
