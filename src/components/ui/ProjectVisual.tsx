import type { Project } from "@/data/portfolio";

/** Original, decorative illustrations used in place of project screenshots. */
export function ProjectVisual({ type }: { type: Project["visual"] }) {
  return type === "cycle" ? <CycleVisual /> : <DashboardVisual />;
}

function CycleVisual() {
  const days = 28;
  const r = 118;
  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden>
      <div className="absolute size-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.28),transparent)] blur-xl" />
      <svg viewBox="0 0 300 300" className="relative w-[min(78%,22rem)]">
        <circle cx="150" cy="150" r={r} fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="26" />
        <circle
          cx="150"
          cy="150"
          r={r}
          fill="none"
          stroke="#f01002"
          strokeWidth="26"
          strokeLinecap="round"
          strokeDasharray={`${(2 * Math.PI * r * 5) / days} ${2 * Math.PI * r}`}
          transform="rotate(-90 150 150)"
          opacity="0.9"
        />
        {Array.from({ length: days }, (_, i) => {
          const a = (i / days) * Math.PI * 2 - Math.PI / 2;
          const x = 150 + Math.cos(a) * r;
          const y = 150 + Math.sin(a) * r;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i < 5 ? 3.2 : 2.4}
              fill={i < 5 ? "#fff" : "rgb(255 255 255 / 0.28)"}
            />
          );
        })}
        <circle cx="150" cy="150" r="78" fill="#0a0a0a" stroke="rgb(255 255 255 / 0.08)" />
        <circle cx="150" cy="150" r="58" fill="none" stroke="rgb(255 255 255 / 0.05)" strokeDasharray="2 6" />
        <path
          d="M150 122c-8 11-16 20-16 31a16 16 0 0 0 32 0c0-11-8-20-16-31Z"
          fill="#f01002"
        />
      </svg>
      <div className="absolute bottom-6 left-6 right-6 flex gap-2">
        {[64, 40, 52].map((w, i) => (
          <span key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}px` }} />
        ))}
      </div>
    </div>
  );
}

function DashboardVisual() {
  const rows = [0, 1, 2, 3, 4, 5];
  return (
    <div className="relative h-full w-full px-6 pb-6 pt-16 sm:px-8 sm:pb-8 sm:pt-20" aria-hidden>
      <div className="absolute right-0 top-0 size-[60%] bg-[radial-gradient(closest-side,rgb(240_16_2/0.2),transparent)] blur-xl" />
      <div className="relative flex h-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b] shadow-2xl">
        {/* sidebar */}
        <div className="hidden w-[22%] flex-col gap-3 border-r border-white/5 p-4 sm:flex">
          <span className="mb-2 size-6 rounded-md bg-accent" />
          {[70, 55, 80, 50, 62].map((w, i) => (
            <span
              key={i}
              className={`h-2 rounded-full ${i === 1 ? "bg-white/50" : "bg-white/10"}`}
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
        {/* main */}
        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="h-3 w-1/3 rounded-full bg-white/30" />
            <span className="h-6 w-16 rounded-full border border-white/10" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["bg-emerald-400", "bg-amber-400", "bg-white/30"].map((dot, i) => (
              <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                <span className={`block size-2 rounded-full ${dot}`} />
                <span className="mt-3 block h-2 w-3/4 rounded-full bg-white/20" />
                <span className="mt-2 block h-2 w-1/2 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
          <div className="hidden h-20 items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] px-3 pb-3 pt-4 sm:flex">
            {[38, 62, 45, 80, 56, 70, 92, 50, 66, 74, 58, 84].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${i === 6 ? "bg-accent" : "bg-white/15"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex-1 space-y-2.5 overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] p-3">
            {rows.map((r) => (
              <div key={r} className="flex items-center gap-3">
                <span className="size-5 shrink-0 rounded-full bg-white/10" />
                <span className="h-2 flex-1 rounded-full bg-white/10" />
                <span className={`h-2 w-10 rounded-full ${r === 0 ? "bg-accent" : "bg-white/10"}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
