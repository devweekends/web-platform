const FELLOWS = 30

/** How far down each bar reaches, in percent. Together their ends draw an arch. */
const pillars = Array.from({ length: FELLOWS }, (_, i) => {
  const x = (i - (FELLOWS - 1) / 2) / 13.2
  const arch = Math.abs(x) < 1 ? Math.sqrt(1 - x * x) : 0
  return { height: Math.round((100 - arch * 86) * 10) / 10, delay: Math.round(Math.abs(x) * 420) }
})

/** Qantara means bridge. The bars of the Dev Weekends logo carry this one, one bar for each fellow. */
export function Bridge({ caption }: { caption: string }) {
  return (
    <div>
      <div aria-hidden="true">
        <div className="h-2 rounded-[2px] bg-white sm:h-2.5" />
        <div className="flex h-[clamp(110px,15vw,200px)] justify-between gap-[clamp(2px,0.7vw,10px)]">
          {pillars.map((pillar, i) => (
            <span
              key={i}
              className="qx-pillar max-w-[22px] flex-1 rounded-b-[2px] bg-white"
              style={{ height: `${pillar.height}%`, animationDelay: `${pillar.delay}ms` }}
            />
          ))}
        </div>
      </div>
      <p className="mt-5 text-[15px] text-[#A3A3A3]">{caption}</p>
    </div>
  )
}
