export const SITE = {
  name: "Ubai Kamran",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ubai-portfollio.vercel.app",
  title: "Ubai Kamran, AI/ML Engineer",
  description:
    "AI/ML engineer and Artificial Intelligence student at UET Lahore. I build language-model applications that show where their answers come from.",
  email: "ubaimughal186@gmail.com",
  phone: { label: "+92 331 8763517", href: "tel:+923318763517" },
  github: "https://github.com/UbaiKamran",
  linkedin: "https://www.linkedin.com/in/ubai-kamran",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;
