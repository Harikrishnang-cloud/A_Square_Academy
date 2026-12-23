"use client";

import { useState } from "react";
import Image from "next/image";

interface Tutor {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
  twitter?: string;
  linkedin?: string;
}

const TUTORS: Tutor[] = [
  {
    id: "anjana",
    name: "Anjana S",
    role: "Lead Math Faculty & Founder",
    experience: "14+ Years Exp",
    bio: "14+ years experience mentoring 3,000+ board students. Expert in Calculus, Geometry, and Competitive problem-solving.",
    image: "/Teachers/anjana.png",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "Abhijith",
    name: "Abhijith T U",
    role: "Head of Engineering Mathematics",
    experience: "10+ Years Exp",
    bio: "Former University Professor with doctoral research in Applied Mathematics. Master of M1/M2/M3 & Transform Calculus.",
    image: "/Teachers/abhijith.png",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "anand-mohan",
    name: "Anand Mohan",
    role: "Foundation & Olympiad Specialist",
    experience: "12+ Years Exp",
    bio: "M.Sc. Mathematics. Lead educator for CBSE, ICSE & State boards, with 98% distinction track record.",
    image: "",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "Hari-Krishnan",
    name: "Hari Krishnan G",
    role: "Senior Faculty +1 & +2 Higher Secondary",
    experience: "6+ Years Exp",
    bio: "M.Sc. Mathematics. Lead educator for CBSE, ICSE & State boards, with 98% distinction track record.",
    image: "/Teachers/Harikrishnan.png",
    twitter: "https://twitter.com",
    linkedin: "https://www.linkedin.com/in/harikrishnan-g-1315721b7/",
  },
];

export default function TutorsSection() {
  const [activeTutorId, setActiveTutorId] = useState<string | null>(null);

  return (
    <section id="tutors" className="py-12 sm:py-20 relative z-10 scroll-mt-24" aria-labelledby="tutors-heading">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14 px-2 sm:px-4">
        <span className="inline-block text-[#02b378] font-bold text-xs sm:text-sm tracking-wider uppercase mb-1.5 sm:mb-2">
          Tutors
        </span>
        <h2
          id="tutors-heading"
          className="text-2xl sm:text-4xl font-extrabold text-[#182233] tracking-tight mb-2.5 sm:mb-4"
        >
          Meet the Heroes
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-xl mx-auto">
          At A² Academy, our expert mathematics faculty and university rank holders guide thousands of students. We offer the conceptual clarity and problem-solving abilities to succeed.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-7">
        {TUTORS.map((tutor) => {
          const isActive = activeTutorId === tutor.id;
          // Fallback initials if image is empty
          const initials = tutor.name
            .split(" ")
            .map((n) => n[0])
            .filter(Boolean)
            .slice(0, 2)
            .join("");

          return (
            <div
              key={tutor.id}
              tabIndex={0}
              onClick={() => setActiveTutorId(isActive ? null : tutor.id)}
              className="group relative overflow-hidden border border-gray-100 bg-[#F9FAFB] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 aspect-[3/4] min-h-[210px] sm:min-h-[320px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02b378]"
            >
              {/* Full-bleed Teacher Image / Initials Background */}
              {tutor.image ? (
                <Image
                  src={tutor.image}
                  alt={tutor.name}
                  fill
                  unoptimized
                  className={`object-cover object-top transition-transform duration-500 group-hover:scale-105 group-hover:delay-200 ${
                    isActive ? "scale-105" : ""
                  }`}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#02b378]/15 via-emerald-50 to-[#182233]/10 text-[#02b378] font-extrabold text-5xl select-none pb-12">
                  {initials}
                </div>
              )}

              {/* Bottom Gradient Scrim + Resting Name & Role */}
              <div
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#182233]/95 via-[#182233]/70 to-transparent pt-16 pb-5 px-5 text-left transition-opacity duration-300 group-hover:opacity-0 group-hover:delay-200 group-focus-within:opacity-0 ${
                  isActive ? "opacity-0" : ""
                }`}
              >
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {tutor.name}
                </h3>
                <p className="text-xs sm:text-[13px] font-medium text-[#02b378] mt-0.5">
                  {tutor.role}
                </p>
              </div>

              {/* Hover / Focus / Tap Complete Details Overlay (Reveals after 200ms delay on hover) */}
              <div
                className={`absolute inset-0 bg-[#182233]/92 backdrop-blur-xs p-6 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-hover:delay-200 group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto ${
                  isActive
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }`}
              >
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {tutor.name}
                </h3>

                <p className="text-xs font-semibold text-[#02b378] mt-1 mb-3">
                  {tutor.role}
                </p>

                {/* Experience Pill Tag */}
                {tutor.experience && (
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-xs text-[11px] font-small bg-[#02b378]/20 text-emerald-200 border border-[#02b378]/40">
                      {tutor.experience}
                    </span>
                  </div>
                )}

                {/* Complete Bio */}
                <p className="text-slate-200 text-xs sm:text-[13px] leading-relaxed mb-4">
                  {tutor.bio}
                </p>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-3 pt-1 text-slate-300">
                  {/* Twitter / X */}
                  <a
                    href={tutor.twitter || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tutor.name} Twitter Profile`}
                    className="p-2 rounded-full bg-white/10 hover:text-white hover:bg-[#02b378] transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={tutor.linkedin || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tutor.name} LinkedIn Profile`}
                    className="p-2 rounded-full bg-white/10 hover:text-white hover:bg-[#02b378] transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
