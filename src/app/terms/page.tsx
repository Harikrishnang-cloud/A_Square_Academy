"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { FileText, Scale, Mail, Phone, ChevronRight } from "lucide-react";

const LAST_UPDATED = "December 23, 2026";

export default function TermsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#fdfefe] bg-[radial-gradient(circle_at_92%_12%,rgba(254,243,230,0.85)_0%,transparent_45%),radial-gradient(circle_at_5%_90%,rgba(215,248,238,0.7)_0%,transparent_42%)]">
      {/* Background Concentric Radar Rings */}
      <svg
        className="pointer-events-none absolute -top-12 -left-16 h-[640px] w-[640px] select-none opacity-80 z-0"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="300" cy="300" r="100" stroke="#02b378" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="160" stroke="#02b378" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="220" stroke="#02b378" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="280" stroke="#02b378" strokeOpacity="0.12" strokeWidth="1.2" strokeDasharray="3 3" />
      </svg>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-12">
        <Breadcrumbs items={[{ label: "Terms & Conditions", href: "/terms" }]} />
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182233] tracking-tight mb-3">
            Terms &amp; <span className="text-[#02b378]">Conditions</span>
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Last updated: <span className="font-semibold text-[#182233]">{LAST_UPDATED}</span>
          </p>
        </section>

        {/* Terms Card */}
        <article className="bg-white/95 rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-8 text-gray-600 text-sm sm:text-[15px] leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the A² Academy website (a2academy.online), submitting an enquiry, or enrolling in
              our online or offline mathematics tuition programs, you agree to be bound by these Terms &amp; Conditions
              and our{" "}
              <Link href="/privacy-policy" className="text-[#02b378] font-semibold hover:underline">
                Privacy Policy
              </Link>
              . If you are under 18 years of age, your parent or legal guardian must review and accept these terms on
              your behalf.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              2. Tuition Services &amp; Trial Classes
            </h2>
            <p>
              A² Academy provides structured mathematics coaching for school standards (Classes 5–10 across SSLC, CBSE,
              ICSE, and IGCSE), Higher Secondary (+1 &amp; +2 DHSE/CBSE), Polytechnic, Degree/PG (B.Sc/M.Sc), and KTU
              B.Tech Engineering Mathematics. Free trial classes are subject to faculty availability and prior booking.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              3. Enrollment, Fees &amp; Refunds
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Course fees, batch timings, and payment schedules are communicated prior to admission confirmation.</li>
              <li>Fees must be paid on time as per the agreed monthly or term schedule to maintain uninterrupted batch access.</li>
              <li>
                Any refund or batch-transfer requests are reviewed case-by-case based on classes attended and academy
                policy communicated at enrollment.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              4. Student Code of Conduct
            </h2>
            <p>
              Students are expected to maintain respectful behavior toward faculty and peers during both online and
              offline sessions, attend classes punctually, and complete assigned practice sheets and mock tests.
              A² Academy reserves the right to suspend or discontinue access for repeated misconduct or disruption.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              5. Intellectual Property &amp; Study Materials
            </h2>
            <p>
              All lecture notes, worksheets, recorded sessions, mock test papers, and website content provided by
              A² Academy are our intellectual property and are licensed strictly for the enrolled student&apos;s personal
              academic use. Recording, redistributing, reselling, or publicly sharing class materials without written
              permission is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              6. Academic Outcomes &amp; Limitation of Liability
            </h2>
            <p>
              While our faculty is dedicated to conceptual clarity, individual doubt solving, and exam-blueprint
              preparation, final exam scores depend on each student&apos;s consistent attendance, practice, and effort.
              A² Academy is not liable for indirect or incidental damages arising from internet outages, third-party
              platform interruptions, or circumstances beyond our reasonable control.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              7. Changes &amp; Governing Law
            </h2>
            <p>
              We may update these Terms &amp; Conditions periodically; continued use of our website or services
              constitutes acceptance of the revised terms. These terms are governed by the laws of India, with
              jurisdiction in Kerala.
            </p>
          </section>

          <section className="rounded-xl bg-[#e8faf2]/70 border border-emerald-200/70 p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-bold text-[#182233] mb-2 flex items-center gap-2">
              <Scale size={18} className="text-[#02b378]" />
              8. Questions &amp; Support
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-3">
              For clarifications regarding admissions, fees, or these terms, reach out to our team:
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-[#182233]">
              <a
                href="mailto:contact@asquareacademy.com"
                className="inline-flex items-center gap-2 hover:text-[#02b378] transition-colors"
              >
                <Mail size={15} className="text-[#02b378]" />
                contact@asquareacademy.com
              </a>
              <a
                href="tel:+919496982826"
                className="inline-flex items-center gap-2 hover:text-[#02b378] transition-colors"
              >
                <Phone size={15} className="text-[#02b378]" />
                +91 94969 82826
              </a>
            </div>
          </section>

          <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs sm:text-sm">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1 font-bold text-[#02b378] hover:text-[#019966] transition-colors"
            >
              <span>Read Privacy Policy</span>
              <ChevronRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="font-semibold text-gray-500 hover:text-[#182233] transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
