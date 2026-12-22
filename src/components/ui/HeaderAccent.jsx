'use client';

export default function HeaderAccent() {
  return (
    <>
      {/* Base dark indigo-purple gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#231942] via-[#2F245C] to-[#1E1B3A] pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[300px] rounded-full bg-[#8A63FF]/18 blur-[110px] pointer-events-none" />

      {/* Left batik ornamental accent — proportioned to frame left corner without overlapping center text */}
      <img
        src="/kiri-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 h-[62%] sm:h-[78%] md:h-[90%] w-auto max-w-[28%] sm:max-w-[24%] lg:max-w-[22%] xl:max-w-[310px] object-contain object-left-bottom opacity-30 sm:opacity-65 lg:opacity-85 z-0"
      />

      {/* Right batik ornamental accent — proportioned to frame right corner without overlapping center text */}
      <img
        src="/kanan-header.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 h-[62%] sm:h-[80%] md:h-[92%] w-auto max-w-[32%] sm:max-w-[26%] lg:max-w-[25%] xl:max-w-[350px] object-contain object-right-bottom opacity-35 sm:opacity-70 lg:opacity-90 z-0"
      />

      {/* Soft center readability scrim for smaller viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(35,25,66,0.45)_0%,transparent_70%)] z-[1]"
      />

      {/* Subtle bottom edge blend */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10" />
    </>
  )
}
