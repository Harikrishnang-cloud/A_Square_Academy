import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Book a Free Trial Class | A² Academy",
  description:
    "Contact A² Academy to book a free 1-on-1 mathematics trial class, inquire about batch timings, or speak with our Kerala & Gulf NRI academic helpline (+91 94969 82826).",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact A² Academy | Book a Free Maths Trial Class",
    description:
      "Reach A² Academy via phone, WhatsApp (+91 94969 82826), or our online enquiry form for SSLC, CBSE, +1/+2 & KTU Maths batches.",
    url: "https://a2academy.online/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact A² Academy | Book a Free Maths Trial Class",
    description:
      "Call or WhatsApp +91 94969 82826 to book your free 1-on-1 trial mathematics class.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
