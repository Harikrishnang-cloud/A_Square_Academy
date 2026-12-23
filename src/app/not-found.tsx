import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Home, BookOpen, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found (404) | A² Academy",
  description: "The requested page could not be found on A² Academy.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#fdfefe] bg-[radial-gradient(circle_at_92%_12%,rgba(254,243,230,0.85)_0%,transparent_45%),radial-gradient(circle_at_5%_90%,rgba(215,248,238,0.7)_0%,transparent_42%)]">
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#02b378] border border-emerald-200/80 uppercase tracking-wider mb-4">
          404 • Page Not Found
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182233] tracking-tight mb-4">
          We Couldn&apos;t Find That <span className="text-[#02b378]">Page</span>
        </h1>

        <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          The link you followed may be outdated or moved. Explore our mathematics
          courses or return to the A² Academy homepage.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#02b378] hover:bg-[#019966] text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-md shadow-[#02b378]/25 transition-all"
          >
            <Home size={16} />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 bg-[#e8faf2] hover:bg-[#d5f5e7] text-[#02b378] font-semibold text-sm px-6 py-3 rounded-lg border border-emerald-200/70 transition-all"
          >
            <BookOpen size={16} />
            <span>Browse Courses</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#182233] font-semibold text-sm px-6 py-3 rounded-lg border border-gray-200 transition-all"
          >
            <Phone size={16} className="text-[#02b378]" />
            <span>Contact Us</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
