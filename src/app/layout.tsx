import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "A² Academy | Best Mathematics Tuition in Kerala - SSLC, Plus Two & KTU B.Tech",
  description:
    "Kerala's premier mathematics tuition academy offering expert coaching for Class 5 to 10 (SSLC/CBSE/ICSE), +1, +2 Higher Secondary (DHSE), and KTU B.Tech Engineering Mathematics (M1, M2, M3, Discrete). 1-on-1 doubt clearing & proven A+ results.",
  keywords: [
    "Maths tuition Kerala",
    "SSLC maths tuition Kerala",
    "Plus two maths tuition Kerala",
    "DHSE mathematics tuition",
    "KTU engineering maths tuition",
    "B.Tech maths tuition Kerala",
    "CBSE maths tuition Kerala",
    "A2 Academy Kerala",
    "A Square Mathematics Academy",
    "Online maths tuition Kochi Trivandrum Kozhikode Thrissur",
    "MAT 101 MAT 102 tuition KTU",
    "Vedic maths classes Kerala",
  ],
  authors: [{ name: "A² Academy Kerala" }],
  creator: "A² Academy",
  publisher: "A² Academy",
  metadataBase: new URL("https://a2academy.online"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "A² Academy | Premier Mathematics Tuition Academy in Kerala",
    description:
      "Join Kerala's top-rated mathematics coaching for SSLC, +1, +2 (State & CBSE) and KTU Engineering Mathematics. Expert mentors, comprehensive mock tests, and 100% pass guarantee.",
    url: "https://a2academy.online",
    siteName: "A² Academy Kerala",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/a2-academy-logo.png",
        width: 512,
        height: 512,
        alt: "A² Academy Kerala Mathematics Tuition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A² Academy | Best Mathematics Tuition in Kerala",
    description:
      "Kerala's trusted mathematics coaching for SSLC, Plus Two DHSE, and KTU B.Tech Engineering Maths.",
    images: ["/a2-academy-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Kerala, India",
  },
};

import ToastProvider from "@/components/ToastProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://a2academy.online/#organization",
        name: "A² Academy - Mathematics Tuition Kerala",
        alternateName: ["A² Academy", "A Square Mathematics Academy"],
        url: "https://a2academy.online",
        logo: {
          "@type": "ImageObject",
          url: "https://a2academy.online/a2-academy-logo.png",
        },
        description:
          "Specialized mathematics tuition academy in Kerala providing live online and offline coaching for Classes 5–10 (SSLC, CBSE, ICSE, IGCSE), Plus One & Plus Two (DHSE/CBSE), Polytechnic, Degree/PG, and KTU B.Tech Engineering Mathematics.",
        email: "contact@asquareacademy.com",
        telephone: "+91-9496982826",
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Kerala" },
          { "@type": "City", name: "Thiruvananthapuram" },
          { "@type": "City", name: "Kollam" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Oman" },
          { "@type": "Country", name: "Qatar" },
          { "@type": "Country", name: "Kuwait" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "Bahrain" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9496982826",
          contactType: "admissions",
          areaServed: ["IN", "AE", "OM", "QA", "KW", "SA", "BH"],
          availableLanguage: ["English", "Malayalam"],
        },
        sameAs: ["https://wa.me/919496982826"],
      },
      {
        "@type": "WebSite",
        "@id": "https://a2academy.online/#website",
        url: "https://a2academy.online",
        name: "A² Academy",
        publisher: {
          "@id": "https://a2academy.online/#organization",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "Person",
        name: "Anjana S",
        jobTitle: "Lead Math Faculty & Founder",
        worksFor: { "@id": "https://a2academy.online/#organization" },
      },
      {
        "@type": "Person",
        name: "Abhijith T U",
        jobTitle: "Head of Engineering Mathematics",
        worksFor: { "@id": "https://a2academy.online/#organization" },
      },
      {
        "@type": "Person",
        name: "Anand Mohan",
        jobTitle: "Foundation & Olympiad Specialist",
        worksFor: { "@id": "https://a2academy.online/#organization" },
      },
      {
        "@type": "Person",
        name: "Hari Krishnan G",
        jobTitle: "Senior Faculty +1 & +2 Higher Secondary",
        worksFor: { "@id": "https://a2academy.online/#organization" },
        sameAs: ["https://www.linkedin.com/in/harikrishnan-g-1315721b7/"],
      },
    ],
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
