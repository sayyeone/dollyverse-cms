'use client';

export default function HeaderAccent() {
  return (
    <>
      {/* Ambient purple glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#231942] via-[#2F245C] to-[#1E1B3A] pointer-events-none" />
      <div className="absolute -top-24 left-1/3 w-[520px] h-[320px] rounded-full bg-[#8A63FF]/20 blur-[110px] pointer-events-none" />

      {/* Left batik ornamental accent */}
      <img
        src="/kiri-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 h-[72%] sm:h-[88%] md:h-full w-auto max-w-[46%] sm:max-w-[38%] object-contain object-left-bottom opacity-35 sm:opacity-55 lg:opacity-80 z-0"
      />

      {/* Right batik ornamental accent */}
      <img
        src="/kanan-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 h-[72%] sm:h-[90%] md:h-full w-auto max-w-[52%] sm:max-w-[44%] object-contain object-right-bottom opacity-45 sm:opacity-70 lg:opacity-90 z-0"
      />

      {/* Subtle bottom edge blend */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10" />
    </>
  )
}
