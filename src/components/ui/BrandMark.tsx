export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill="#131317"
          stroke="#222228"
          strokeWidth="2.5"
        />
        <path d="M20 18V46" stroke="#F4F4F6" strokeWidth="5.5" strokeLinecap="round" />
        <path
          d="M44 18L26 32L44 46"
          stroke="#E5A93C"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="32" r="3" fill="#FFFFFF" />
      </svg>
      {!compact && (
        <div className="flex items-baseline gap-1.5">
          <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#F4F4F6]">
            KINO
          </span>
          <span className="hidden sm:inline font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#8A8A94]">
            STAGE
          </span>
        </div>
      )}
    </div>
  );
}
