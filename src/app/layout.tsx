import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntroLoader } from "@/components/IntroLoader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AIProjectAssistant } from "@/components/AIProjectAssistant";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devlytics — Beyond Technology. Building Tomorrow.",
  description:
    "Devlytics is a digital technology and innovation company delivering Web Development, Software Development, AI & Automation, Data Analytics, Mobile Apps, and Digital Growth.",
  keywords: [
    "Devlytics",
    "Web Development",
    "Software Development",
    "AI & Automation",
    "Data Analytics",
    "Mobile App Development",
    "Digital Marketing",
    "Next.js",
  ],
  openGraph: {
    title: "Devlytics — Beyond Technology. Building Tomorrow.",
    description:
      "We Build. We Analyze. We Innovate. Transforming ideas into powerful software, intelligent data solutions, and next-generation digital experiences.",
    type: "website",
    siteName: "Devlytics",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-theme-page text-theme-main">
        <ThemeProvider>
          <IntroLoader />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <WhatsAppButton />
          <AIProjectAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
