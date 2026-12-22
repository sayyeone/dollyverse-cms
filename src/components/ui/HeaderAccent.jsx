'use client';

export default function HeaderAccent() {
  return (
    <>
      {/* Base dark indigo-purple gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#231942] via-[#2F245C] to-[#1E1B3A] pointer-events-none" />
      <div className="absolute -top-24 left-1/3 w-[520px] h-[300px] rounded-full bg-[#8A63FF]/18 blur-[110px] pointer-events-none" />

      {/* Left batik ornamental accent — full banner height below navbar */}
      <img
        src="/kiri-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 h-[58%] sm:h-[85%] md:h-[92%] w-auto max-w-[34%] sm:max-w-[25%] object-contain object-left-bottom opacity-30 sm:opacity-80 lg:opacity-90 z-0"
      />

      {/* Right batik ornamental accent — full banner height below navbar */}
      <img
        src="/kanan-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 h-[58%] sm:h-[88%] md:h-[95%] w-auto max-w-[38%] sm:max-w-[30%] object-contain object-right-bottom opacity-35 sm:opacity-85 lg:opacity-95 z-0"
      />

      {/* Subtle bottom edge blend */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10" />
    </>
  )
}
