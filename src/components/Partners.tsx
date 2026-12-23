"use client";

interface TrustFeature {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
}

const TRUST_FEATURES: TrustFeature[] = [
  {
    id: "kerala-state",
    title: "Kerala State Syllabus",
    subtitle: "SCERT • SSLC & DHSE +2",
    
  },
  {
    id: "cbse-icse",
    title: "CBSE / ICSE / IGCSE",
    subtitle: "Classes 5 to 12 All Boards",
    
  },
  {
    id: "online-classes",
    title: "Interactive Online Classes",
    subtitle: "Live 1-on-1 & Smart Batches",
    
  },
  {
    id: "expert-tutors",
    title: "Expert Math Faculty",
    subtitle: "University Rank Holders",
    
  },
];

export default function Partners() {
  return (
    <section
      aria-label="Academic Curricula & Features"
      className="py-10 relative z-20 my-8"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-10">
        {/* Left Trust Stat */}
        <div className="flex items-center justify-center sm:justify-start gap-3.5 shrink-0 text-center sm:text-left lg:pr-8 lg:border-r lg:border-gray-100">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-2xl sm:text-3xl font-black text-[#02b378] tracking-tight leading-none">
              250+
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-gray-900 mt-1">
              Schools &amp; Collaborations
            </span>
            <span className="text-[11px] font-medium text-gray-400">
              Across Kerala &amp; Gulf NRI Batches
            </span>
          </div>
        </div>

        {/* Marquee Curricula & Academic Pillars */}
        <div
          className="relative flex-1 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          <div className="animate-marquee py-1">
            {[...TRUST_FEATURES, ...TRUST_FEATURES].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                aria-hidden={idx >= TRUST_FEATURES.length}
                className="group shrink-0 mr-6 sm:mr-8 lg:mr-10 min-w-[220px] sm:min-w-[240px] flex flex-col justify-center p-4 sm:p-4.5 rounded-xl bg-white/80 hover:bg-white border border-gray-100/80 hover:border-gray-200 shadow-2xs hover:shadow-xs transition-all duration-200"
              >
                <span className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#02b378] transition-colors leading-snug whitespace-nowrap">
                  {item.title}
                </span>
                <span className="text-[10.5px] sm:text-[11.5px] text-gray-500 font-medium mt-0.5 leading-tight whitespace-nowrap">
                  {item.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
