import TruckSilhouette from './TruckSilhouette'
import { ArrowRight } from './Icons'

const quickStats = [
  { value: '700', unit: 'lb-ft', label: 'Max Torque' },
  { value: '13,500', unit: 'lbs', label: 'Max Towing' },
  { value: '0–60', unit: '4.0s', label: 'Raptor R' },
]

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-steel-950 pt-28 pb-16 sm:pt-32"
    >
      {/* Background texture + glow */}
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-ignite-500/20 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-steel-950 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ignite-500/40 bg-ignite-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ignite-400">
            <span className="h-1.5 w-1.5 rounded-full bg-ignite-400" />
            All-New 2026 Lineup
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            BUILT TO
            <span className="block bg-gradient-to-r from-ignite-400 via-ignite-500 to-steel-300 bg-clip-text text-transparent">
              OUTWORK ANYTHING
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
            The 2026 Ford F-150 fuses raw capability with intelligent technology.
            More power, more towing, and a smarter cabin — engineered for the job
            site and the open road.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-md bg-ignite-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-ignite-500/30 transition hover:bg-ignite-400"
            >
              Build Your F-150
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#performance"
              className="inline-flex items-center gap-2 rounded-md border border-steel-700 bg-steel-900/60 px-7 py-3.5 text-sm font-semibold text-steel-100 transition hover:border-steel-500 hover:bg-steel-800"
            >
              Explore Capability
            </a>
          </div>
        </div>

        {/* Truck illustration */}
        <div className="relative mt-12 sm:mt-16">
          <TruckSilhouette className="animate-float mx-auto w-full max-w-4xl drop-shadow-[0_30px_50px_rgba(31,127,230,0.15)]" />
        </div>

        {/* Quick stats bar */}
        <div className="mx-auto mt-4 grid max-w-3xl grid-cols-3 divide-x divide-steel-800 rounded-xl border border-steel-800 bg-steel-900/50 backdrop-blur sm:mt-8">
          {quickStats.map((s) => (
            <div key={s.label} className="px-3 py-5 text-center sm:px-6">
              <div className="font-display text-2xl font-bold text-white sm:text-4xl">
                {s.value}
                <span className="ml-1 text-sm font-medium text-ignite-400 sm:text-base">
                  {s.unit}
                </span>
              </div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-steel-400 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
