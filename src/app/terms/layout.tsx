import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | A² Academy",
  description:
    "Review A² Academy's Terms & Conditions covering tuition enrollment, trial classes, fees, student conduct, and study material usage.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | A² Academy",
    description:
      "Academy guidelines for enrollment, fees, study materials, and student conduct at A² Academy.",
    url: "https://a2academy.online/terms",
    type: "website",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
