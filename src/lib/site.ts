export const SITE = {
  name: "Felix Creative Hub",
  location: "Nairobi, Kenya",
  whatsappUrl: "https://wa.me/254741447740",
  headline: "Design, Print & Digital Services for Nairobi Businesses.",
  tagline:
    "Catalogues, flyers & brochures, letterheads & business cards, posters, receipt books, banner printing, logo design, branding, video editing, website development, digital marketing and online services for Nairobi businesses.",
  phoneDisplay: "0741 447740",
  phoneTel: "+254741447740",
  email: "felixlumbi435@gmail.com",
  whatsappDefaultMessage:
    "Hello Felix Creative Hub! I'd like to discuss a creative project.",
};

export function whatsappLink(message: string = SITE.whatsappDefaultMessage) {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:${SITE.phoneTel}`;
}

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/felixcreativehub" },
  { label: "Facebook", href: "https://www.facebook.com/felixkinyanjui.ba" },
  { label: "TikTok", href: "https://www.tiktok.com/@felixcreativehub1" },
  { label: "X", href: "https://x.com/felixcreativehub" },
];

export const SERVICES = [
  {
    id: "print-design",
    title: "Print Design & Stationery",
    blurb:
      "Print-ready materials that help Nairobi businesses present themselves clearly and professionally.",
    items: [
      "Catalogues",
      "Flyers & brochures",
      "Letterheads & business cards",
      "Posters",
      "Receipt books",
      "Banner printing",
    ],
  },
  {
    id: "branding-creative",
    title: "Branding & Creative",
    blurb:
      "Distinctive visual identity and video work shaped around your business.",
    items: [
      "Logo design",
      "Branding",
      "Video editing",
    ],
  },
  {
    id: "digital-services",
    title: "Digital & Online Services",
    blurb:
      "Practical web and digital support to help your business reach more customers online.",
    items: [
      "Website development",
      "Digital marketing",
      "Online services",
    ],
  },
] as const;
