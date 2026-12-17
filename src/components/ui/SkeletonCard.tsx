export function SkeletonCard() {
  return (
    <div className="rounded-xl bg-[#131317] kino-hairline overflow-hidden animate-pulse">
      <div className="aspect-video w-full bg-[#1A1A20]" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-4/5 rounded bg-[#222228]" />
        <div className="h-3 w-1/2 rounded bg-[#1A1A20]" />
      </div>
    </div>
  );
}
