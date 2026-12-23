"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What is A² Academy and which classes do you teach?",
    answer:
      "A² Academy is a specialized mathematics tuition academy in Kerala offering coaching for Classes 5 to 10 (Kerala State SCERT/SSLC, CBSE, ICSE, IGCSE), Plus One & Plus Two (DHSE & CBSE), Polytechnic (S1/S2), B.Sc/M.Sc Mathematics, and KTU B.Tech Engineering Mathematics (M1, M2, M3, Discrete).",
  },
  {
    question: "Are live interactive online classes available across Kerala and for Gulf NRI students?",
    answer:
      "Yes. Students across all 14 districts of Kerala—including Thiruvananthapuram, Kollam, Kochi, Thrissur, and Kozhikode—as well as Gulf NRI students in the UAE, Oman, Qatar, Kuwait, Saudi Arabia, and Bahrain can join live interactive online classes.",
  },
  {
    question: "Is one-to-one (1-on-1) online mathematics tuition available?",
    answer:
      "Yes. Alongside small smart batches, A² Academy provides personalized 1-on-1 online mathematics tuition and dedicated weekly doubt-clearing sessions tailored to each student's pace and syllabus.",
  },
  {
    question: "How does A² Academy help students who struggle with Mathematics?",
    answer:
      "We focus on conceptual clarity before formulas using visual, step-by-step explanations, chapterwise mock tests, and past board/university question paper drills to remove math anxiety and build exam confidence.",
  },
  {
    question: "What qualifications do the mathematics faculty have?",
    answer:
      "Our faculty includes M.Sc. Mathematics educators, university rank holders, and former university faculty with doctoral research in Applied Mathematics and 6 to 14+ years of teaching experience.",
  },
  {
    question: "Do you provide KTU B.Tech Engineering Maths (M1, M2, M3) coaching?",
    answer:
      "Yes. We offer syllabus-aligned coaching for KTU S1 (MAT 101), S2 (MAT 102), S3 (MAT 201), Discrete Mathematical Structures, and supplementary/arrear exam preparation.",
  },
  {
    question: "How can students book a free trial class and enroll?",
    answer:
      "You can book a free 1-on-1 trial class through our Contact page or by calling/WhatsApping +91 94969 82826. After the demo session, our team recommends the ideal batch or 1-on-1 plan.",
  },
  {
    question: "How are parents updated on their child's progress?",
    answer:
      "We share regular chapterwise test scorecards, attendance updates, and mentor feedback directly with parents so you can track measurable improvement throughout the academic year.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-10 sm:py-16 scroll-mt-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="text-center max-w-5xl mx-auto mb-8 sm:mb-12 px-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-[#02b378] border border-emerald-200/80 uppercase tracking-wider mb-2.5">
          Frequently Asked Questions
        </span>
        <h2
          id="faq-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#182233] tracking-tight mt-1 lg:whitespace-nowrap"
        >
          Everything You Need to Know About{" "}
          <span className="text-[#02b378]">A² Academy</span>
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm md:text-[15px] mt-2.5 leading-relaxed max-w-2xl mx-auto">
          Clear answers on our Kerala State, CBSE, Plus Two, and KTU Engineering
          Mathematics batches, trial classes, and doubt-clearing support.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
        {[FAQS.slice(0, 4), FAQS.slice(4, 8)].map((columnFaqs, colIdx) => (
          <div key={colIdx} className="space-y-3 sm:space-y-4">
            {columnFaqs.map((faq, itemIdx) => {
              const index = colIdx * 4 + itemIdx;
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "bg-white border-[#02b378]/40 shadow-md shadow-[#02b378]/5"
                      : "bg-white/90 border-gray-100 hover:border-gray-200 shadow-2xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                  >
                    <h3
                      className={`text-sm sm:text-base font-bold transition-colors ${
                        isOpen ? "text-[#02b378]" : "text-[#182233]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#02b378]" : "text-gray-400"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-5 pt-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100/80 mt-0.5">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-8 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-xs sm:text-sm text-gray-500">
        <span>Still have questions about batches or fees?</span>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="font-bold text-[#02b378] hover:text-[#019966] hover:underline"
          >
            Ask Our Team
          </Link>
          <span className="text-gray-300">•</span>
          <a
            href="tel:+919496982826"
            className="inline-flex items-center gap-1 font-bold text-[#182233] hover:text-[#02b378] transition-colors"
          >
            <Phone size={13} className="text-[#02b378]" />
            +91 94969 82826
          </a>
        </div>
      </div>
    </section>
  );
}
