import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About A² Academy | Online & Live Mathematics Tuition in Kerala",
  description:
    "Learn about A² Academy's mission, 14+ years of mathematics teaching excellence, concept-first methodology, and experienced faculty mentoring Kerala, CBSE, ICSE, IGCSE, Gulf NRI, and KTU B.Tech students.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About A² Academy | Mathematics Tuition Experts in Kerala",
    description:
      "Meet the faculty and discover the concept-first methodology behind A² Academy's 1-on-1 and small-batch mathematics coaching.",
    url: "https://a2academy.online/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About A² Academy | Online Mathematics Tuition Kerala",
    description:
      "Concept-first mathematics coaching for Classes 5–12, Gulf NRI, Polytechnic, Degree & KTU Engineering students.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
