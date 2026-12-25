import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_TITLE = "Ubai Kamran — AI/ML Engineer";
const SITE_DESCRIPTION =
  "AI/ML Engineer building RAG pipelines and LLM applications. BS Artificial Intelligence @ UET Lahore.";
const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://ubai-mughal-portfollio.vercel.app")
);

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Ubai Kamran", "AI Engineer", "Machine Learning", "RAG Pipelines", "LLM Applications", "Portfolio"],
  authors: [{ name: "Ubai Kamran" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Ubai Kamran",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#edf5ff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,300..900;1,300..900&family=Fragment+Mono:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink antialiased selection:bg-tech-blue/20 selection:text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
