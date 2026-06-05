import {
  ScreenIcon,
  ShieldIcon,
  WrenchIcon,
  CompassIcon,
  BoltIcon,
  TowIcon,
} from './Icons'

const features = [
  {
    icon: ScreenIcon,
    title: '15.5" SYNC® 4 Touchscreen',
    body: 'A vivid portrait display with cloud-connected navigation, wireless Apple CarPlay® and Android Auto™, and over-the-air updates.',
  },
  {
    icon: TowIcon,
    title: 'Pro Trailer Hitch Assist',
    body: 'Automated steering, throttle, and braking line you up to the trailer in one smooth motion — no spotter required.',
  },
  {
    icon: BoltIcon,
    title: 'Pro Power Onboard™',
    body: 'Up to 7.2 kW of exportable power turns your bed into a mobile generator for tools, tailgates, or job-site backup.',
  },
  {
    icon: ShieldIcon,
    title: 'Ford Co-Pilot360™ 2.0',
    body: 'Pre-Collision Assist, BlueCruise hands-free highway driving, and 360-degree cameras keep every haul covered.',
  },
  {
    icon: WrenchIcon,
    title: 'Smart Bed & Tailgate',
    body: 'Integrated work surface, onboard scales, smart hitch, and available power tailgate make loading effortless.',
  },
  {
    icon: CompassIcon,
    title: 'Terrain Management System',
    body: 'Seven selectable drive modes — including Tow/Haul, Sand, and Rock Crawl — adapt the truck to any surface.',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-steel-800 bg-steel-950 py-20 sm:py-28"
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-ignite-400">
            Intelligent by Design
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Technology that works as hard as you do
          </h2>
          <p className="mt-4 text-steel-300">
            Every system in the 2026 F-150 is built to make tough jobs simpler —
            from the connected cabin to the smartest bed in its class.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <article
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border border-steel-800 bg-steel-900/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-ignite-500/50 hover:bg-steel-900"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-ignite-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-steel-700 bg-steel-950 text-ignite-400 transition group-hover:border-ignite-500/60 group-hover:text-ignite-400">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-400">
                  {f.body}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
