import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ubai Mughal — AI/ML Engineer",
  description: "Personal portfolio of Ubai Mughal. AI/ML Engineer specializing in production-grade RAG systems, LLM applications, and intelligent architectures.",
  keywords: ["Ubai Mughal", "AI Engineer", "Machine Learning", "RAG Pipelines", "LLM Applications", "Portfolio"],
  authors: [{ name: "Ubai Mughal" }],
  openGraph: {
    title: "Ubai Mughal — AI/ML Engineer",
    description: "Personal portfolio of Ubai Mughal. Building production-grade RAG systems and LLM applications.",
    type: "website",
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
