import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | A² Academy",
  description:
    "Read A² Academy's Privacy Policy detailing how student and parent enquiry information is collected, used, and protected across a2academy.online.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | A² Academy",
    description:
      "How A² Academy collects, uses, and protects student and parent contact information.",
    url: "https://a2academy.online/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
