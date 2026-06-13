export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faq" },
];

export const HERO_LINES = ["I'm Jake Dooley,", "website designer."];

export const SERVICES = [
  {
    icon: "website-design" as const,
    title: "Website Design",
    body: "Custom, modern websites designed around your brand and your customers — never a cookie-cutter template. Built to load fast and look right on every screen.",
  },
  {
    icon: "redesign" as const,
    title: "Website Redesigns",
    body: "Got a site that feels dated, slow, or hard to update? I'll rebuild it into something you're genuinely proud to send people to.",
  },
  {
    icon: "branding" as const,
    title: "Branding & Logo",
    body: "A clean logo, color palette, and type system that makes a small business look established, trustworthy, and unmistakably yours.",
  },
  {
    icon: "hosting" as const,
    title: "Hosting",
    body: "Fast, secure, worry-free hosting. I handle the servers, the SSL, and the backups so your site is simply always online.",
  },
  {
    icon: "care" as const,
    title: "Care & Maintenance",
    body: "Edits, updates, and check-ins handled every month — so your website keeps working for you while you run your business.",
  },
];

export type ProjectTone = "coral" | "violet" | "orange" | "magenta";

export interface Project {
  name: string;
  tone: ProjectTone;
  blurb: string;
  tags: string[];
  placeholder?: boolean;
}

export const PROJECTS: Project[] = [
  {
    name: "Imaginary Cakes",
    tone: "coral",
    blurb:
      "A sweet, mouth-watering site for a custom cake studio — a flavor and design gallery, simple order requests, and a brand that feels every bit as fun as the cakes.",
    tags: ["Website Design", "Hosting"],
  },
  {
    name: "Rachel Clark Photography",
    tone: "violet",
    blurb:
      "A clean, gallery-first portfolio for a portrait and wedding photographer — big imagery, fast loading, and an inquiry form built to turn visitors into booked sessions.",
    tags: ["Website Design", "Branding"],
  },
  {
    name: "Open spot",
    tone: "orange",
    placeholder: true,
    blurb:
      "This is a reserved spot for the next small business I work with. Book a free consult and your website could be the next case study featured right here.",
    tags: ["Available"],
  },
  {
    name: "Open spot",
    tone: "magenta",
    placeholder: true,
    blurb:
      "Another open spot, ready for your project. Whether it's a brand-new site or a redesign, I'd love to make yours the next one in the lineup.",
    tags: ["Available"],
  },
];

export const DESIGNS = [
  {
    title: "Gallery & portfolio",
    caption: "Image-first layouts that let great photography do the talking.",
    tone: "violet" as ProjectTone,
  },
  {
    title: "Booking & inquiries",
    caption: "Friction-free request forms designed to turn visitors into clients.",
    tone: "orange" as ProjectTone,
  },
  {
    title: "Product showcase",
    caption: "Menus and galleries that make a small catalog feel premium.",
    tone: "coral" as ProjectTone,
  },
  {
    title: "Landing pages",
    caption: "Focused, high-converting pages built around a single clear action.",
    tone: "magenta" as ProjectTone,
  },
  {
    title: "Brand & logo systems",
    caption: "Logo, color, and type direction that makes a business look established.",
    tone: "violet" as ProjectTone,
  },
];

export const FAQS = [
  {
    q: "Who are you, and who do you work with?",
    a: "I'm Jake Dooley, an independent website designer in Wilmington, NC. I work almost entirely with small businesses — shops, trades, studios, and local services — that want a website to look like it came from a big agency, without the agency price tag or runaround.",
  },
  {
    q: "How much does a website cost?",
    a: "Every project is scoped to what you actually need, so pricing is tailored rather than one-size-fits-all. Most small-business sites land in a clear, fixed range that we agree on up front — no surprise invoices. Book a free consult and I'll give you a real number.",
  },
  {
    q: "How long does a project take?",
    a: "Because it's just me — focused and efficient — most small-business sites go from kickoff to live in as little as two to four days. You'll always know exactly where things stand.",
  },
  {
    q: "Do you handle hosting and updates?",
    a: "Yes. I offer fast, secure hosting and a simple monthly care plan so your site stays online, updated, and backed up. You run your business; I keep the website healthy.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely — redesigns are a big part of what I do. I'll keep what's working, fix what isn't, and rebuild it into something faster, cleaner, and far easier to update.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Just a conversation. Tell me about your business and your goals on a free consult, and I'll handle the rest — design, copy guidance, and build. Any logos, photos, or text you have are a bonus, not a requirement.",
  },
];

export const CONTACT = {
  email: "jake@dooleyclan.com",
  phone: "980-313-6267",
  location: "Wilmington, NC",
};

export const TONE_GRADIENTS: Record<ProjectTone, string> = {
  coral: "radial-gradient(120% 120% at 20% 12%, #ffb1a8 0%, #ff6f7d 40%, #c33a63 100%)",
  violet: "radial-gradient(120% 120% at 20% 12%, #b07bff 0%, #7a3cf0 38%, #3a168f 100%)",
  orange: "radial-gradient(125% 125% at 18% 8%, #ffd27a 0%, #ff8a3c 42%, #c43d12 100%)",
  magenta: "radial-gradient(120% 120% at 22% 10%, #ff8bd0 0%, #f0399b 40%, #8f1452 100%)",
};
