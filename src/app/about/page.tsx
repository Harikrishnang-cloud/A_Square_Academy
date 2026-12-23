"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import TutorsSection from "@/components/TutorsSection";
import Footer from "@/components/Footer";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  LineChart,
  Target,
  Users,
  ChevronRight,
} from "lucide-react";

const STATS = [
  {
    value: "5,000+",
    label: "Students Mentored",
    sublabel: "Across Kerala & online",
    icon: Users,
    badgeClass: "bg-emerald-50 text-[#02b378]",
  },
  {
    value: "98%",
    label: "A+ & Distinction Rate",
    sublabel: "In Board & University exams",
    icon: Award,
    badgeClass: "bg-amber-50 text-[#f5a623]",
  },
  {
    value: "14+ Yrs",
    label: "Teaching Excellence",
    sublabel: "Led by university rank holders",
    icon: GraduationCap,
    badgeClass: "bg-blue-50 text-blue-600",
  },
  {
    value: "1-on-1",
    label: "Doubt Clearing",
    sublabel: "Individual attention every week",
    icon: HeartHandshake,
    badgeClass: "bg-pink-50 text-pink-600",
  },
];

const METHODOLOGY = [
  {
    title: "Conceptual Clarity First",
    description:
      "We replace rote memorization with intuitive visual explanations and step-by-step logic so students understand the 'why' behind every formula.",
    icon: Users,
    badgeClass: "bg-emerald-50 text-[#02b378]",
  },
  {
    title: "Personalized Attention",
    description:
      "Small interactive batches paired with dedicated 1-on-1 doubt-clearing sessions ensure every learner progresses at a comfortable, confident pace.",
    icon: Users,
    badgeClass: "bg-blue-50 text-blue-600",
  },
  {
    title: "Blueprint & Mock Mastery",
    description:
      "Weekly chapterwise assessments, previous year question paper drills, and time-management strategies tailored to SSLC, DHSE, CBSE, and KTU exams.",
    icon: LineChart,
    badgeClass: "bg-amber-50 text-[#f5a623]",
  },
  {
    title: "Continuous Parent Updates",
    description:
      "Transparent test scorecards, attendance tracking, and regular mentor check-ins keep parents informed at every stage of the academic year.",
    icon: CheckCircle2,
    badgeClass: "bg-pink-50 text-pink-600",
  },
];

const PROGRAMS = [
  {
    tag: "School Foundation",
    title: "Classes 5 to 10",
    boards: "SSLC • CBSE • ICSE • IGCSE",
    description:
      "Building rock-solid arithmetic, algebra, and geometry foundations while eliminating math fear early and preparing students for top board scores.",
  },
  {
    tag: "Higher Secondary",
    title: "Plus One & Plus Two",
    boards: "Kerala DHSE • CBSE • ISC",
    description:
      "Deep mastery of Calculus, Vectors, Matrices, and Probability with board blueprint focus and competitive problem-solving speed.",
  },
  {
    tag: "College & University",
    title: "Engineering & Degree",
    boards: "KTU B.Tech • Polytechnic • B.Sc / M.Sc",
    description:
      "Structured coaching for M1, M2, M3, Discrete Mathematics, and Polytechnic S1/S2 papers designed for clear understanding and high SGPA.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#fdfefe] bg-[radial-gradient(circle_at_92%_12%,rgba(254,243,230,0.85)_0%,transparent_45%),radial-gradient(circle_at_5%_90%,rgba(215,248,238,0.7)_0%,transparent_42%)]">
      {/* Background Concentric Radar Rings (Left) */}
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
        <circle cx="140" cy="300" r="4.5" fill="#02b378" />
        <circle cx="300" cy="80" r="4" fill="#02b378" />
      </svg>

      {/* Background Concentric Radar Rings (Right) */}
      <svg
        className="pointer-events-none absolute top-1/3 -right-16 h-[640px] w-[640px] select-none opacity-80 z-0"
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="320" cy="320" r="140" stroke="#02b378" strokeOpacity="0.12" strokeWidth="1.2" />
        <circle cx="320" cy="320" r="210" stroke="#02b378" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="320" cy="320" r="280" stroke="#02b378" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="320" cy="320" r="310" stroke="#02b378" strokeOpacity="0.1" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="470" cy="470" r="4" fill="#02b378" />
        <circle cx="180" cy="460" r="4.5" fill="#02b378" />
      </svg>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-8">
        <Breadcrumbs items={[{ label: "About Us", href: "/about" }]} />
        {/* Hero Header */}
        <section className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#182233] tracking-tight leading-[1.18] mb-4 sm:mb-5">
            Making Mathematics <span className="text-[#02b378]">Simple</span>,{" "}
            <span className="text-[#02b378]">Intuitive</span> &amp; Fear-Free
          </h1>

          <p className="text-gray-500 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-2xl mx-auto mb-7 sm:mb-8">
            A² Academy is Kerala&apos;s dedicated mathematics learning institution—helping
            school, higher secondary, and engineering students turn math anxiety
            into lasting confidence and top exam results.
          </p>

          <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-4">
            <Link
              href="/courses"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-[#02b378] hover:bg-[#019966] text-white font-semibold text-xs sm:text-sm px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-lg shadow-md shadow-[#02b378]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#02b378]/35 whitespace-nowrap"
            >
              <span>Explore Courses</span>
              <ChevronRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-[#e8faf2] hover:bg-[#d5f5e7] text-[#02b378] font-semibold text-xs sm:text-sm px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-emerald-200/70 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Book Free Trial</span>
            </Link>
          </div>
        </section>

        {/* Impact Stats Strip */}
        <section aria-label="Academy Achievements" className="mb-12 sm:mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white/95 rounded-2xl p-3.5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.badgeClass}`}
                  >
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#182233] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-sm font-bold text-[#182233] mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {stat.sublabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our Story, Mission & Vision */}
        <section className="mb-16 sm:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Story */}
          <div className="lg:col-span-6 bg-white/95 rounded-2xl p-7 sm:p-9 border border-gray-100 shadow-sm flex flex-col justify-center">
            <span className="text-xs font-bold text-[#02b378] uppercase tracking-wider mb-2">
              Our Story
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182233] tracking-tight mb-4">
              Built by Passionate Educators Who Believe Anyone Can Master Math
            </h2>
            <div className="space-y-4 text-gray-600 text-sm sm:text-[15px] leading-relaxed">
              <p>
                Too many bright students struggle with mathematics—not because
                the subject is beyond them, but because they were taught to
                memorize steps instead of understanding ideas. A² Academy was
                founded to change that experience across Kerala.
              </p>
              <p>
                Starting with a small group of SSLC and Plus Two learners, our
                faculty combined clear conceptual teaching with structured
                practice and patient 1-on-1 mentoring. Today, we guide thousands
                of students from Class 5 through Higher Secondary, Polytechnic,
                B.Sc/M.Sc Mathematics, and KTU B.Tech Engineering Mathematics.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold text-[#182233]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#02b378]" />
                Kerala State &amp; CBSE Aligned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#02b378]" />
                Online &amp; Offline Batches
              </span>
            </div>
          </div>

          {/* Right: Mission & Vision Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
            {/* Mission Card (Brand Green) */}
            <div className="flex-1 bg-[#02b378] text-white rounded-2xl p-7 sm:p-8 shadow-xl shadow-[#02b378]/20 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-11 h-11 rounded-lg bg-white/20 backdrop-blur-xs flex items-center justify-center text-white mb-5">
                  <Target size={22} strokeWidth={2.2} />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-white">
                  Our Mission
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  To deliver personalized, concept-driven mathematics coaching
                  that empowers every student—whether catching up on basics or
                  aiming for full A+ and university ranks—with clarity and
                  confidence.
                </p>
              </div>
            </div>

            {/* Vision Card (Dark Navy) */}
            <div className="flex-1 bg-[#182233] text-white rounded-2xl p-7 sm:p-8 shadow-xl shadow-[#182233]/15 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#02b378]/20 text-[#02b378] flex items-center justify-center mb-5">
                  <Compass size={22} strokeWidth={2.2} />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-white">
                  Our Vision
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To be Kerala&apos;s most trusted mathematics academy where
                  students genuinely enjoy problem solving, parents see
                  measurable growth, and every learner unlocks their academic
                  and career potential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The A² Teaching Methodology */}
        <section className="mb-16 sm:mb-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-bold text-[#02b378] uppercase tracking-wider">
              How We Teach
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#182233] tracking-tight mt-2">
              The A² Learning Methodology
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm md:text-[15px] mt-2.5 leading-relaxed">
              Every class is designed around understanding, guided practice, and
              consistent feedback—never rushed lectures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {METHODOLOGY.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 ${item.badgeClass}`}
                  >
                    <Icon size={23} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-lg font-bold text-[#182233] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-[13.5px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Programs We Offer */}
        <section className="mb-10 sm:mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-bold text-[#02b378] uppercase tracking-wider">
              Who We Mentor
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#182233] tracking-tight mt-2">
              Structured Programs for Every Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PROGRAMS.map((program) => (
              <div
                key={program.title}
                className="bg-[#F9FAFB] hover:bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#02b378] bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md mb-3">
                    {program.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#182233] mb-1">
                    {program.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-3">
                    {program.boards}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-5">
                    {program.description}
                  </p>
                </div>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#02b378] hover:text-[#019966] transition-colors"
                >
                  <span>View Syllabus &amp; Batches</span>
                  <ChevronRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Reuse Existing Faculty Section */}
        <TutorsSection />
      </main>

      <Footer />
    </div>
  );
}
