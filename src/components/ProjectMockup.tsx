/**
 * CSS-rendered dashboard mockup used as a project "screenshot".
 * Keeps the bundle lean (no image assets) while looking like a real app UI.
 */
export default function ProjectMockup({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* App chrome */}
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-ink-900/80 px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-2 h-3.5 flex-1 rounded bg-white/5" />
      </div>

      {/* App body */}
      <div className="flex h-[calc(100%-1.75rem)]">
        {/* Sidebar */}
        <div className="hidden w-16 flex-col gap-2 border-r border-white/10 bg-ink-900/50 p-2.5 sm:flex">
          <span className="h-7 w-full rounded-md" style={{ background: accent, opacity: 0.85 }} />
          {[0.4, 0.25, 0.25, 0.25].map((o, i) => (
            <span key={i} className="h-6 w-full rounded-md bg-white/10" style={{ opacity: o }} />
          ))}
        </div>

        {/* Main panel */}
        <div className="flex-1 space-y-3 p-3.5">
          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <span className="block h-2 w-8 rounded bg-white/15" />
                <span
                  className="mt-1.5 block h-3 w-12 rounded"
                  style={{ background: accent, opacity: 0.7 - i * 0.12 }}
                />
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex h-20 items-end gap-1.5">
              {[40, 65, 50, 80, 60, 90, 72, 95, 68].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(to top, ${accent}, ${accent}55)`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.02] p-1.5"
              >
                <span className="h-5 w-5 rounded-full" style={{ background: accent, opacity: 0.6 }} />
                <span className="h-2 flex-1 rounded bg-white/10" />
                <span className="h-2 w-10 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
