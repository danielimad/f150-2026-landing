import { BoltIcon, TowIcon, GaugeIcon, LeafIcon } from './Icons'

const powertrains = [
  {
    name: '3.5L EcoBoost® V6',
    hp: '400 hp',
    tq: '500 lb-ft',
    note: 'Twin-turbo workhorse',
  },
  {
    name: '5.0L Ti-VCT V8',
    hp: '400 hp',
    tq: '410 lb-ft',
    note: 'Naturally aspirated power',
  },
  {
    name: 'PowerBoost® Hybrid',
    hp: '430 hp',
    tq: '570 lb-ft',
    note: 'Pro Power Onboard™',
  },
  {
    name: '3.5L High-Output V6',
    hp: '720 hp',
    tq: '700 lb-ft',
    note: 'Raptor R performance',
  },
]

const headline = [
  { icon: GaugeIcon, value: '720', unit: 'HP', label: 'Peak horsepower (Raptor R)' },
  { icon: BoltIcon, value: '700', unit: 'LB-FT', label: 'Maximum torque' },
  { icon: TowIcon, value: '13,500', unit: 'LBS', label: 'Max conventional towing' },
  { icon: LeafIcon, value: '7.2', unit: 'KW', label: 'Pro Power Onboard™ output' },
]

export default function Specs() {
  return (
    <section
      id="performance"
      className="relative border-t border-steel-800 bg-steel-900 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-ignite-400">
            Performance &amp; Capability
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Power that pulls its weight
          </h2>
          <p className="mt-4 text-steel-300">
            Five available powertrains, best-in-class towing, and a fully boxed
            high-strength steel frame. Whatever the payload, the F-150 delivers
            confidence under load.
          </p>
        </div>

        {/* Headline metrics */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {headline.map((m) => {
            const Icon = m.icon
            return (
              <div
                key={m.label}
                className="group rounded-xl border border-steel-800 bg-steel-950/60 p-6 transition hover:border-ignite-500/60 hover:bg-steel-950"
              >
                <Icon className="h-7 w-7 text-ignite-400" />
                <div className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
                  {m.value}
                  <span className="ml-1 text-base font-semibold text-steel-400">
                    {m.unit}
                  </span>
                </div>
                <div className="mt-2 text-sm text-steel-400">{m.label}</div>
              </div>
            )
          })}
        </div>

        {/* Powertrain table */}
        <div className="mt-12 overflow-hidden rounded-xl border border-steel-800">
          <div className="grid grid-cols-12 gap-2 border-b border-steel-800 bg-steel-950/60 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-steel-400">
            <div className="col-span-6 sm:col-span-5">Engine</div>
            <div className="col-span-3 text-right sm:col-span-2">Power</div>
            <div className="col-span-3 text-right sm:col-span-2">Torque</div>
            <div className="hidden text-right sm:col-span-3 sm:block">Highlight</div>
          </div>
          {powertrains.map((p, i) => (
            <div
              key={p.name}
              className={`grid grid-cols-12 items-center gap-2 px-6 py-4 text-sm transition hover:bg-steel-800/40 ${
                i !== powertrains.length - 1 ? 'border-b border-steel-800/70' : ''
              }`}
            >
              <div className="col-span-6 font-medium text-white sm:col-span-5">
                {p.name}
              </div>
              <div className="col-span-3 text-right font-display font-semibold text-ignite-400 sm:col-span-2">
                {p.hp}
              </div>
              <div className="col-span-3 text-right font-display font-semibold text-steel-100 sm:col-span-2">
                {p.tq}
              </div>
              <div className="hidden text-right text-steel-400 sm:col-span-3 sm:block">
                {p.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
