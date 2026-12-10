import { tickerItems } from "@/lib/site";

export default function Ticker() {
  const row = (key: number) =>
    tickerItems.map((t) => (
      <span key={`${key}-${t}`} className="flex items-center">
        <span className="px-[22px]">{t}</span>
        <span className="opacity-60">/</span>
      </span>
    ));

  return (
    <div
      className="overflow-hidden whitespace-nowrap bg-ink py-3 text-xs font-medium uppercase tracking-[0.12em] text-white"
      aria-label={tickerItems.join(". ")}
    >
      <div className="ticker" aria-hidden="true">
        {row(1)}
        {row(2)}
        {row(3)}
        {row(4)}
      </div>
    </div>
  );
}
