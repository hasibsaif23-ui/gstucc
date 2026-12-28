import type { Metadata } from "next";
import { Lexend, Source_Sans_3, EB_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotProvider } from "@/components/ChatbotContext";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { LogoIntroSplash } from "@/components/LogoIntroSplash";
import { CmsProvider } from "@/components/CmsProvider";
import { getLiveCmsData } from "@/lib/cms";

export const revalidate = 15;

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "GSTU Career Club (GSTUCC) — Join and Grow with Us",
    template: "%s | GSTU Career Club",
  },
  description:
    "Official website of GSTU Career Club (GSTUCC). Empowering 5,000+ members and 3,000+ alumni through 500+ workshops, competitions, corporate networking, research, and career leadership since 2017.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cmsData = await getLiveCmsData();

  return (
    <html
      lang="en"
      className={`${lexend.variable} ${sourceSans.variable} ${ebGaramond.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f9f9] text-[#09121a] selection:bg-[#0f5c61] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#0f5c61] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <CmsProvider initialData={cmsData}>
          <ChatbotProvider>
            <LogoIntroSplash />
            <ScrollProgressBar />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </ChatbotProvider>
        </CmsProvider>
      </body>
    </html>
  );
}
