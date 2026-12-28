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

const SITE_URL = "https://gstucc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GSTU Career Club (GSTUCC) — Join and Grow with Us",
    template: "%s | GSTU Career Club (GSTUCC)",
  },
  description:
    "Official website of GSTU Career Club (GSTUCC) at Gopalganj Science and Technology University (GSTU). Empowering 5,000+ members and 3,000+ alumni through 500+ workshops, job fairs, competitions, research, and leadership programs since 2017.",
  keywords: [
    "GSTU Career Club",
    "GSTUCC",
    "Career Club",
    "Gopalganj Science and Technology University Career Club",
    "GSTU Club",
    "BSMRSTU Career Club",
    "GSTU Job Fair",
    "GSTUCC Gopalganj",
    "Student Career Club Bangladesh",
  ],
  authors: [{ name: "GSTU Career Club (GSTUCC)", url: SITE_URL }],
  creator: "GSTU Career Club (GSTUCC)",
  publisher: "GSTU Career Club (GSTUCC)",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "nAlVFDu16KpWrhe3DHtKitWOiFoBlLzHzdXRX3kOjnY",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "GSTU Career Club (GSTUCC)",
    title: "GSTU Career Club (GSTUCC) — Join and Grow with Us",
    description:
      "Student-led career development organization at Gopalganj Science and Technology University. 5,000+ members, 3,000+ alumni, 500+ programs, and 50+ corporate & club collaborations since 2017.",
    images: [
      {
        url: "/images/events/club_banner_group.webp",
        width: 1200,
        height: 630,
        alt: "GSTU Career Club (GSTUCC) — Join and Grow with Us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTU Career Club (GSTUCC) — Join and Grow with Us",
    description:
      "Official portal of GSTU Career Club (GSTUCC) at Gopalganj Science and Technology University — events, committees, Find Membership, blog, and 2026–27 roadmap.",
    images: ["/images/events/club_banner_group.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "GSTU Career Club",
      alternateName: [
        "GSTUCC",
        "Gopalganj Science and Technology University Career Club",
        "Career Club GSTU",
        "BSMRSTU Career Club",
      ],
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/gstucc_logo_intro.webp`,
      image: `${SITE_URL}/images/events/club_banner_group.webp`,
      description:
        "Student-led, non-profit career development organization at Gopalganj Science and Technology University (GSTU), founded April 19, 2017.",
      foundingDate: "2017-04-19",
      email: "careerclub@gstu.edu.bd",
      telephone: "+8801776523864",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gopalganj Science and Technology University",
        addressLocality: "Gopalganj",
        postalCode: "8105",
        addressCountry: "BD",
      },
      sameAs: [
        "https://www.facebook.com/gstucc.org",
        "https://www.linkedin.com/company/gstu-career-club-gstucc/posts/",
        "https://www.youtube.com/@gstucareerclub",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "GSTU Career Club (GSTUCC)",
      alternateName: ["GSTUCC", "GSTU Career Club"],
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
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
      suppressHydrationWarning
      className={`${lexend.variable} ${sourceSans.variable} ${ebGaramond.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/brand/gstucc_logo_intro.webp"
          fetchPriority="high"
        />
        <style
          dangerouslySetInnerHTML={{
            __html:
              "@keyframes gstucc-pre-spin{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(360deg)}}html.gstucc-splash-pending,html.gstucc-splash-pending body{background:#FFFFFF!important;overflow:hidden!important}html.gstucc-splash-pending body::before{content:'';position:fixed;inset:0;z-index:9997;background:linear-gradient(90deg,#063F38 0%,#17595D 50%,#232935 100%) 0 0/100% 3px no-repeat,radial-gradient(circle at 50% 48%,#FFFFFF 0%,#FFFFFF 56%,#F4F8F7 100%);pointer-events:auto}html.gstucc-splash-pending body::after{content:'';position:fixed;left:50%;top:50%;width:104px;height:104px;margin-top:-12px;z-index:9997;border-radius:9999px;background:conic-gradient(from 0deg,transparent 0deg,transparent 215deg,#232A35 352deg,transparent 360deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5.5px));animation:gstucc-pre-spin 0.72s linear infinite;pointer-events:none}@media(min-width:640px){html.gstucc-splash-pending body::after{width:132px;height:132px;margin-top:-16px;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 7.5px),#000 calc(100% - 7px));mask:radial-gradient(farthest-side,transparent calc(100% - 7.5px),#000 calc(100% - 7px))}}",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(window.location.pathname==='/'&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){document.documentElement.classList.add('gstucc-splash-pending');window.setTimeout(function(){document.documentElement.classList.remove('gstucc-splash-pending');},3800);}}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f6f9f9] text-[#09121a] selection:bg-[#0f5c61] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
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
