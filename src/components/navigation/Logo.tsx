"use client";

interface LogoProps {
  scrolled: boolean;
  lightHeader?: boolean;
  className?: string;
}

export default function Logo({ scrolled, lightHeader = false, className = "" }: LogoProps) {
  const needsLightBackdrop = !scrolled && !lightHeader;

  return (
    <div
      className={`flex items-center select-none transition-all duration-300 ${
        needsLightBackdrop ? "bg-white/95 px-2.5 py-1 rounded-[2px] shadow-sm" : ""
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo.png"
        alt="Quickmas Integrated Logistics"
        className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
