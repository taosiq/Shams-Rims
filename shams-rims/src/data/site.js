// Single source of truth for the business details and page content.
// Edit this file to change phone, hours, services, gallery, FAQs, etc.

import beforeAfterChrome from "../assets/images/before-after-chrome.jpg";
import beforeAfterSplit from "../assets/images/before-after-split.jpg";
import caliperAmg from "../assets/images/caliper-amg.webp";
import caliperPorsche from "../assets/images/caliper-porsche.jpg";
import colorPalette from "../assets/images/color-palette-rims.jpg";
import customOrange from "../assets/images/custom-orange-black.jpg";
import customPurple from "../assets/images/custom-purple-lip.jpg";
import glossBlack from "../assets/images/gloss-black-red-caliper.jpg";
import machinedBlack from "../assets/images/machined-face-black.jpg";
import machinedBlue from "../assets/images/machined-face-blue.jpg";
import powderCoat from "../assets/images/powder-coat-gunmetal.jpg";
import refinishedPair from "../assets/images/refinished-pair.jpg";

export const images = {
  beforeAfterChrome,
  beforeAfterSplit,
  caliperAmg,
  caliperPorsche,
  colorPalette,
  customOrange,
  customPurple,
  glossBlack,
  machinedBlack,
  machinedBlue,
  powderCoat,
  refinishedPair,
};

const address = {
  street: "4601 C St Barnabas Rd",
  city: "Temple Hills",
  region: "MD",
  zip: "20748",
};
const fullAddress = `${address.street}, ${address.city}, ${address.region} ${address.zip}`;

export const business = {
  name: "Shams Mobile Wheel Repair",
  altName: "Shams Auto Rims",
  tagline: "Any Time. Any Where.",
  description:
    "Rim and caliper repair, refinishing and custom painting — at your location or at our Temple Hills, MD shop.",
  phoneDisplay: "(571) 307-0308",
  phoneHref: "tel:+15713070308",
  smsHref: "sms:+15713070308",
  email: "shams.rims@gmail.com",
  address,
  fullAddress,
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=15&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`,
  timeZone: "America/New_York",
  // days: 0 = Sunday … 6 = Saturday. open/close are 24h "HH:MM".
  hours: [
    { label: "Monday – Friday", days: [1, 2, 3, 4, 5], open: "09:00", close: "18:00" },
    { label: "Saturday", days: [6], open: "10:00", close: "16:00" },
    { label: "Sunday", days: [0], open: null, close: null },
  ],
  // Optional: paste a Formspree (or similar) endpoint to deliver the contact
  // form straight to the inbox, e.g. "https://formspree.io/f/abcdwxyz".
  // Left empty, the form opens the visitor's email app with the message ready.
  formEndpoint: "",
};

// Add the client's real profile URLs. Icons with an empty url are hidden.
export const socials = [
  { name: "Facebook", icon: "fa-facebook-f", url: "" },
  { name: "Instagram", icon: "fa-instagram", url: "" },
  { name: "TikTok", icon: "fa-tiktok", url: "" },
  { name: "Google", icon: "fa-google", url: "" },
  { name: "Yelp", icon: "fa-yelp", url: "" },
].filter((s) => s.url);

export const services = [
  {
    slug: "mobile-repair",
    number: "01",
    title: "Mobile Rim Repair",
    icon: "fa-truck-fast",
    short:
      "Curb rash, scuffs and scratches repaired in your driveway, office lot or wherever your car is parked.",
    description:
      "Our mobile setup brings the workshop to you. Whether it's a quick curb-rash fix or a full cosmetic restoration, we handle it on site — so your day keeps moving while your wheels get fixed.",
    features: [
      "On-site rim repair and restoration",
      "Curb rash and scuff repair",
      "Scratch removal and color blending",
      "Flexible, convenient scheduling",
      "No need to drop your car at a shop",
    ],
    image: machinedBlack,
    imageAlt: "Freshly repaired machined-face alloy wheel on a black sedan",
  },
  {
    slug: "oxidized-refinishing",
    number: "02",
    title: "Oxidized Wheel Refinishing",
    icon: "fa-wand-magic-sparkles",
    short:
      "Chalky, corroded or peeling wheels stripped back and refinished to a deep, factory-fresh shine.",
    description:
      "Oxidation and failing clear coat don't mean you need new wheels. We strip, treat and refinish what you already have, bringing tired, cloudy wheels back to a finish that looks brand new.",
    features: [
      "Complete surface restoration",
      "Corrosion treatment",
      "Multi-stage sanding and polishing",
      "Protective clear coat application",
      "Long-lasting, easy-to-clean finish",
    ],
    image: beforeAfterSplit,
    imageAlt: "Split view of one wheel: oxidized and corroded on the left, refinished silver on the right",
  },
  {
    slug: "custom-color",
    number: "03",
    title: "Custom Colors & Finishes",
    icon: "fa-palette",
    short:
      "Gloss, matte, satin, metallic or two-tone — any color you can imagine, matched to your build.",
    description:
      "Make your car stand out. Pick from a huge range of colors and sheens, or bring us a reference and we'll match it. Accent lips, two-tone faces and color-matched calipers are all on the table.",
    features: [
      "Unlimited color options",
      "Gloss, matte or satin finishes",
      "Metallic and pearl effects",
      "Custom color matching",
      "Two-tone and accent designs",
    ],
    image: customOrange,
    imageAlt: "Black wheel with candy-orange machined spokes in a paint shop",
  },
  {
    slug: "caliper-painting",
    number: "04",
    title: "Caliper Painting",
    icon: "fa-gauge-high",
    short:
      "High-temperature caliper paint in any color for a sporty, premium look behind every spoke.",
    description:
      "Painted calipers are one of the quickest ways to make a car look sharper. We clean, prep and coat your calipers with high-temperature paint that's built to handle brake heat.",
    features: [
      "High-temperature resistant paint",
      "Multiple color options",
      "Logo application available",
      "Complete cleaning and prep",
      "Quick turnaround time",
    ],
    image: caliperAmg,
    imageAlt: "Bright red painted performance brake caliper on a drilled rotor",
  },
];

export const processSteps = [
  {
    title: "Inspect & quote",
    text: "We look over your wheels or calipers, talk through the finish you want and give you a clear quote.",
  },
  {
    title: "Prep",
    text: "Everything is cleaned, stripped and sanded so the new finish bonds properly and lasts.",
  },
  {
    title: "Repair",
    text: "Curb rash, gouges, scratches and corrosion are filled, shaped and smoothed out.",
  },
  {
    title: "Paint & finish",
    text: "Primer, base color and a protective clear coat — in exactly the color and sheen you picked.",
  },
  {
    title: "Final check & hand-back",
    text: "We inspect every detail under light before your wheels go back on the road.",
  },
];

export const gallery = [
  {
    src: beforeAfterChrome,
    title: "Multi-spoke restoration",
    category: "Refinishing",
    shape: "big",
    alt: "Before and after: a dull, curb-damaged multi-spoke wheel restored to a bright polished finish",
  },
  {
    src: glossBlack,
    title: "Gloss black + red calipers",
    category: "Calipers",
    shape: "tall",
    alt: "Gloss black wheel on a black truck with a red painted brake caliper",
  },
  {
    src: customPurple,
    title: "Gloss black with purple lip",
    category: "Custom Color",
    shape: "tall",
    alt: "Gloss black five-spoke wheel with a purple painted lip",
  },
  {
    src: refinishedPair,
    title: "Satin graphite refinish",
    category: "Refinishing",
    shape: "wide",
    alt: "Pair of refinished wheels in satin graphite on a workbench",
  },
  {
    src: caliperPorsche,
    title: "Red caliper detail",
    category: "Calipers",
    shape: "tall",
    alt: "Close-up of a silver five-spoke wheel with a red painted brake caliper",
  },
  {
    src: customOrange,
    title: "Black & candy-orange two-tone",
    category: "Custom Color",
    shape: "wide",
    alt: "Black wheel with candy-orange accents",
  },
  {
    src: machinedBlue,
    title: "Machined-face two-tone",
    category: "Refinishing",
    shape: "tall",
    alt: "Machined-face black and silver alloy wheel on a blue car",
  },
  {
    src: caliperAmg,
    title: "Painted performance caliper",
    category: "Calipers",
    shape: "wide",
    alt: "Red painted performance brake caliper",
  },
  {
    src: powderCoat,
    title: "Metallic gunmetal finish",
    category: "Custom Color",
    shape: "wide",
    alt: "Wheels hanging in a paint booth with a fresh metallic gunmetal finish",
  },
  {
    src: beforeAfterSplit,
    title: "Oxidation removal",
    category: "Refinishing",
    alt: "Half-oxidized, half-restored silver alloy wheel",
  },
  {
    src: machinedBlack,
    title: "Machined face, gloss black",
    category: "Refinishing",
    shape: "tall",
    alt: "Machined-face alloy wheel with gloss black pockets",
  },
  {
    src: colorPalette,
    title: "Pick your color",
    category: "Custom Color",
    alt: "Steel wheels painted in green, teal, blue and graphite",
  },
];

export const faqs = [
  {
    q: "Do you really come to me?",
    a: "Yes — mobile service is what we're built around. We can work at your home, office or wherever your car is parked. Call or text and we'll confirm we cover your area.",
  },
  {
    q: "How do I get a quote?",
    a: "The fastest way is to text us a few clear photos of the wheels or calipers along with what you'd like done. You can also call, or send the form on our contact page.",
  },
  {
    q: "Can you match a specific color?",
    a: "Yes. Choose from gloss, matte or satin, metallic or pearl, or bring a reference and we'll match it. Two-tone faces and accent lips are available too.",
  },
  {
    q: "Is refinishing cheaper than buying new wheels?",
    a: "In most cases, yes. Curb rash, oxidation and faded clear coat are cosmetic problems — restoring your existing wheels is usually far more affordable than replacing them.",
  },
  {
    q: "How long does a job take?",
    a: "It depends on the work and the number of wheels. We'll give you a time estimate together with your quote so you can plan around it.",
  },
];

// Paste real customer reviews here (e.g. from Google). The reviews section
// stays hidden until this list has entries.
// { name: "First L.", text: "…", rating: 5, source: "Google" }
export const reviews = [];
