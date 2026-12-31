export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  note: string;
  image: { src: string; width: number; height: number; alt: string };
  file: { href: string; label: string };
  verify?: { href: string; label: string };
}

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-ibm",
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM, through Coursera",
    date: "July 2026",
    note: "Coursera confirmed my identity and that I took part in the course. Anyone can check the record.",
    image: {
      src: "/certificates/ibm-generative-ai.webp",
      width: 1253,
      height: 960,
      alt: "IBM course certificate for Generative AI: Introduction and Applications, awarded to Ubai Kamran on 24 July 2026",
    },
    file: { href: "/certificates/ibm-generative-ai.png", label: "Open the image" },
    verify: { href: "https://coursera.org/verify/NCAFVV6Y56GA", label: "Verify on Coursera" },
  },
  {
    id: "cert-ncai",
    title: "Artificial Intelligence internship",
    issuer: "National Centre of Artificial Intelligence (NCAI), UET Lahore",
    date: "January to March 2026",
    note: "The centre’s letter calls me “proficient in his field and a good team worker”.",
    image: {
      src: "/certificates/ncai-internship.webp",
      width: 1400,
      height: 1972,
      alt: "Signed NCAI letter certifying that Ubai Kamran completed an Artificial Intelligence internship from 6 January to 6 March 2026",
    },
    file: { href: "/certificates/ncai-internship.pdf", label: "Open the PDF" },
  },
];
