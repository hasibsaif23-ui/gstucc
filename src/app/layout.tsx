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
  applicationName: "GSTU Career Club (GSTUCC)",
  category: "education",
  title: {
    default:
      "GSTU Career Club (GSTUCC) — Official Website | Gopalganj Science and Technology University",
    template: "%s | GSTU Career Club (GSTUCC)",
  },
  description:
    "Official website of GSTU Career Club (GSTUCC) at Gopalganj Science and Technology University. Explore 500+ career events, job fairs, 6 wings, executive committee, Find Membership directory, blog, and how to join.",
  keywords: [
    "GSTU Career Club",
    "GSTUCC",
    "GSTU Career Club official website",
    "Gopalganj Science and Technology University Career Club",
    "Career Club GSTU",
    "BSMRSTU Career Club",
    "GSTU Job Fair",
    "GSTU Career Club Committee",
    "GSTU Career Club Membership",
    "GSTU Club",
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
      memberOf: {
        "@type": "CollegeOrUniversity",
        name: "Gopalganj Science and Technology University",
        alternateName: ["GSTU", "BSMRSTU"],
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+8801776523864",
        email: "careerclub@gstu.edu.bd",
        contactType: "customer support",
        areaServed: "BD",
        availableLanguage: ["English", "Bengali"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "GSTU Career Club (GSTUCC)",
      alternateName: ["GSTUCC", "GSTU Career Club"],
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/committee?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is GSTU Career Club (GSTUCC)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GSTU Career Club (GSTUCC) is the premier student-led, non-profit career development organization at Gopalganj Science and Technology University (GSTU), founded on April 19, 2017. With 5,000+ members, 3,000+ alumni, and 500+ programs, it prepares students for corporate careers, entrepreneurship, research, and higher studies.",
          },
        },
        {
          "@type": "Question",
          name: "How can students join GSTU Career Club?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Students of Gopalganj Science and Technology University can apply for General Membership through the Join the Club page at https://gstucc.vercel.app/join using the official registration form or by contacting the club's official Facebook page.",
          },
        },
        {
          "@type": "Question",
          name: "What are the six specialized wings of GSTU Career Club?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GSTUCC operates six wings: School of Entrepreneurship Development, School of Spoken English & Communication, School of Research & Publications, Debating & Public Speaking Wing, Cultural, Mental Wellbeing & Creative Wing, and Foreign Affairs & Corporate Relations.",
          },
        },
        {
          "@type": "Question",
          name: "How can I verify or find a GSTU Career Club member?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Visitors can search current and past Executive Committee members, advisors, and club leaders by name, designation, department, or session using the Find Membership directory at https://gstucc.vercel.app/committee.",
          },
        },
        {
          "@type": "Question",
          name: "How can companies or university clubs collaborate with GSTU Career Club?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Corporate recruiters, trainers, and university clubs can reach GSTU Career Club via email at careerclub@gstu.edu.bd, phone at 01776-523864, or through the Contact & Collaborate page at https://gstucc.vercel.app/contact.",
          },
        },
      ],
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
              "html.gstucc-splash-pending,html.gstucc-splash-pending body{background:#FFFFFF!important;overflow:hidden!important}html.gstucc-splash-pending body::before{content:'';position:fixed;inset:0;z-index:9997;background:linear-gradient(90deg,#063F38 0%,#17595D 50%,#232935 100%) 0 0/100% 3px no-repeat,radial-gradient(circle at 50% 48%,#FFFFFF 0%,#FFFFFF 56%,#F4F8F7 100%);pointer-events:auto}",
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
