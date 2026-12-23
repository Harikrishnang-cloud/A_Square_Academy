"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { ShieldCheck, Lock, Mail, Phone, ChevronRight } from "lucide-react";

const LAST_UPDATED = "December 23, 2026";

export default function PrivacyPolicyPage() {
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
        <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182233] tracking-tight mb-3">
            Privacy <span className="text-[#02b378]">Policy</span>
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Last updated: <span className="font-semibold text-[#182233]">{LAST_UPDATED}</span>
          </p>
        </section>

        {/* Policy Card */}
        <article className="bg-white/95 rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-8 text-gray-600 text-sm sm:text-[15px] leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              1. Introduction
            </h2>
            <p>
              A² Academy (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects the privacy of our students,
              parents, and website visitors across Kerala and beyond. This Privacy Policy explains how we collect,
              use, store, and protect personal information submitted through our website (a2academy.online),
              enquiry forms, WhatsApp helpline, and tuition services.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              2. Information We Collect
            </h2>
            <p className="mb-3">
              When you inquire about courses, book a free trial class, or contact us, we may collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-[#182233]">Student &amp; Parent Details:</strong> Full name, student class/standard
                (e.g., Class 5–10, +1/+2, Polytechnic, B.Sc/M.Sc, or KTU B.Tech), and board/university curriculum.
              </li>
              <li>
                <strong className="text-[#182233]">Contact Information:</strong> Mobile/WhatsApp number and email address.
              </li>
              <li>
                <strong className="text-[#182233]">Enquiry Content:</strong> Questions, preferred batch timings, or
                learning goals shared in your message.
              </li>
              <li>
                <strong className="text-[#182233]">Basic Technical Data:</strong> Standard browser/device metadata
                necessary to deliver the website reliably and prevent automated spam submissions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond to course enquiries and schedule your free 1-on-1 trial class.</li>
              <li>To recommend suitable batches, syllabi, and faculty mentors for your standard.</li>
              <li>To share class schedules, study materials, test feedback, and parent progress updates.</li>
              <li>To improve our website experience and academic support services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              4. Children&apos;s Privacy &amp; Parental Consent
            </h2>
            <p>
              Because many of our learners are school and higher secondary students under 18, we encourage parents or
              legal guardians to submit enquiries or supervise registration. We only collect information strictly
              necessary for academic coaching and parent-teacher communication.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              5. Data Sharing &amp; Storage
            </h2>
            <p>
              We <strong className="text-[#182233]">never sell, rent, or trade</strong> student or parent personal
              information to third-party marketers. Enquiry data is securely processed solely for A² Academy&apos;s
              admissions and academic coordination (including secure internal record-keeping and communication tools
              such as phone, email, and WhatsApp). We may disclose information only if required by applicable Indian law.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              6. Data Security &amp; Retention
            </h2>
            <p>
              We implement reasonable administrative and technical safeguards—including HTTPS encryption and spam/abuse
              protection—to protect your submitted details. We retain enquiry and student records only for as long as
              needed to provide educational support or as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-[#182233] mb-2.5">
              7. Your Rights
            </h2>
            <p>
              You may request access to, correction of, or deletion of your personal contact details at any time by
              reaching out to us via email or phone. You may also opt out of WhatsApp or promotional updates whenever you wish.
            </p>
          </section>

          <section className="rounded-xl bg-[#e8faf2]/70 border border-emerald-200/70 p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-bold text-[#182233] mb-2 flex items-center gap-2">
              <Lock size={18} className="text-[#02b378]" />
              8. Contact Us About Privacy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-3">
              If you have any questions about this Privacy Policy or wish to update or remove your data, please contact:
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
              href="/terms"
              className="inline-flex items-center gap-1 font-bold text-[#02b378] hover:text-[#019966] transition-colors"
            >
              <span>Read Terms &amp; Conditions</span>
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
