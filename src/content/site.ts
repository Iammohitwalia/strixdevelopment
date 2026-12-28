export const nav = [
  { href: "/services", label: "Services", icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" },
  { href: "/work", label: "Work", icon: "M2 7h20v13H2zM16 7V4H8v3" },
  { href: "/about", label: "About", icon: "M12 22a10 10 0 1 0 0-20a10 10 0 0 0 0 20zM12 11v5M12 8h.01" },
  { href: "/team", label: "Team", icon: "M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 3a4 4 0 0 1 0 8M22 21v-2a5 5 0 0 0-3-4" },
  { href: "/careers", label: "Careers", icon: "M22 12h-4l-3 9L9 3l-3 9H2" },
  { href: "/faq", label: "FAQ", icon: "M12 22a10 10 0 1 0 0-20a10 10 0 0 0 0 20zM9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01" },
  { href: "/contact", label: "Contact", icon: "M4 4h16v16H4zM4 6l8 7 8-7" },
];

export const projects = [
  { name: "Boomerang", type: "Design and development", image: "/work/boomerang.svg" },
  { name: "Royal Team", type: "Design", image: "/work/royal.svg" },
  { name: "Purpose Build", type: "Design and development", image: "/work/purpose.svg" },
  { name: "APAC FARMICS", type: "Design and development", image: "/work/apac.svg" },
  { name: "Webflow Consultancy", type: "Design and development", image: "/work/webflow.svg" },
  { name: "My Daily Store", type: "Design and development", image: "/work/mydaily.svg" },
  { name: "Couple Trails", type: "", image: "/work/couple.svg" },
  { name: "GetGoing", type: "", image: "/work/getgoing.svg" },
  { name: "Vision Craft Studio", type: "", image: "/work/vision.svg" },
];

export const team = [
  { name: "Sonu Thakur", role: "Founder and CEO", image: "/team/sonu.jpg" },
  { name: "Gaytri Thakur", role: "Co-Founder and CEO", image: "/team/gaytri.jpg" },
  { name: "Tarun Kumar", role: "Head of Business Development and HR", image: "/team/tarun.jpg" },
  { name: "Mohit Walia", role: "Head of Web Development", image: "/team/mohit.jpg" },
];

// Add `image: "/team/name.jpg"` to show a photo instead of initials
export const members: { name: string; role: string; group: string; image?: string }[] = [
  { name: "Manish Kumar", role: "Head of UI & UX", group: "Design" },
  { name: "Kirti Thakur", role: "Sr. Shopify Developer", group: "Development" },
  { name: "Nishant Thakur", role: "Sr. Frontend Developer", group: "Development" },
  { name: "Muskan Sharma", role: "CMS Developer", group: "Development", image: "/team/muskan.jpg" },
  { name: "Kamal Kishor", role: "Frontend Developer (Webflow)", group: "Development" },
  { name: "Sanjeev Dhiman", role: "Web Developer", group: "Development" },
  { name: "Jitesh Verma", role: "Web Developer", group: "Development" },
  { name: "Amit Kumar", role: "Web Developer", group: "Development", image: "/team/amit.jpg" },
  { name: "Arpit Sharma", role: "Frontend Developer", group: "Development" },
  { name: "Rajani Thakur", role: "Web Developer", group: "Development" },
  { name: "Ananya Narang", role: "Web Developer", group: "Development", image: "/team/ananya.jpg" },
  { name: "Parvati Devi", role: "Office Executive", group: "Operations" },
];

export const teamSize = team.length + members.length;

export const contact = {
  email: "info@strixdevelopment.net",
  // Contact form messages open in WhatsApp to this number (country code, digits only)
  whatsapp: "918557017061",
  phones: ["+91 85570-17061", "+91 98059-97318"],
  address: "1st and 2nd Floor, Ner-Chowk, Distt. Mandi, Himachal Pradesh 175008, India",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/strix-development-private-limited/" },
  { label: "Instagram", href: "https://www.instagram.com/strixdevelopment/" },
  { label: "Facebook", href: "https://www.facebook.com/Strixdevelopment" },
  { label: "Upwork", href: "https://www.upwork.com/agencies/1353885887675305984/" },
];

export const siteUrl = "https://strixdevelopment.net";

export const services = [
  "Website design and development",
  "Online store",
  "Web application",
  "AI integration",
  "Maintenance and support",
];

export const reviews = [
  {
    "quote": "Appreciate the flexibility and fast turnaround. Easy to communicate with Strix— I shared the Figma file, recorded a Loom, granted access to Webflow, and a few hours later, the page was done, and I just needed to make some changes for refinements.",
    "author": "Michelle Ng · Michelle Ng LLC"
  },
  {
    "quote": "Excellent and fast worker that significantly outperformed other designer freelancers on this platform",
    "author": "David Justin · Ego In Arcadia"
  },
  {
    "quote": "Had a good experience with Muskan from Strix for our website development. The development was of good quality and done on time. They are very responsive and solve issues quickly.",
    "author": "Jaikishan Dulani · Brance Technologies"
  },
  {
    "quote": "Fantastic work. Website designs we implemented quickly and correctly. Muskan was very responsive to any queries I had. Would definitely work with her again",
    "author": "Alexander Cooney · Cranford Tech"
  }
];

export const faqs = [
  {
    "q": "What do you build?",
    "a": "Custom websites, online stores, web applications, API integrations and ongoing maintenance."
  },
  {
    "q": "Can you redesign my existing website?",
    "a": "Yes. We review what you have, then rebuild the design and performance around your goals."
  },
  {
    "q": "Which technologies do you use?",
    "a": "WordPress, Shopify, Webflow, React, Angular, Vue.js, Node.js, PHP, Laravel and more, chosen to fit the project."
  },
  {
    "q": "Do you support the site after launch?",
    "a": "Yes, with updates, fixes and ongoing maintenance."
  }
];
