import type { Metadata } from "next";
import { tuitionStandards } from "@/data/tuitionStandards";

export const metadata: Metadata = {
  title: "Mathematics Courses & Syllabi | SSLC, CBSE, +1/+2 & KTU B.Tech – A² Academy",
  description:
    "Explore structured mathematics tuition batches at A² Academy: Classes 5–10 (Kerala State SCERT/SSLC, CBSE, ICSE, IGCSE), Plus One & Plus Two (DHSE/CBSE), Polytechnic, B.Sc/M.Sc, and KTU Engineering Maths (M1, M2, M3, Discrete).",
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: "Mathematics Courses & Syllabi | A² Academy",
    description:
      "Browse school, higher secondary, and KTU Engineering Mathematics batches with live 1-on-1 doubt clearing and mock tests.",
    url: "https://a2academy.online/courses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mathematics Courses & Syllabi | A² Academy",
    description:
      "SSLC, CBSE, ICSE, IGCSE, Plus Two, Polytechnic & KTU Engineering Mathematics courses.",
  },
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const coursesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "A² Academy Mathematics Courses",
    itemListElement: tuitionStandards.map((std, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: std.title,
        description: `${std.grade} (${std.boards}) — ${std.topics.slice(0, 4).join(", ")}.`,
        educationalLevel: std.grade,
        provider: {
          "@type": "EducationalOrganization",
          name: "A² Academy",
          url: "https://a2academy.online",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: ["online", "onsite"],
          courseWorkload: std.schedule,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
      />
      {children}
    </>
  );
}
