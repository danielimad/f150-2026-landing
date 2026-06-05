import { CheckIcon } from './Icons'

const highlights = [
  {
    title: 'Signature C-Clamp LED Lighting',
    body: 'Available animated welcome sequence and full-width light bar give the 2026 F-150 an unmistakable presence after dark.',
  },
  {
    title: 'High-Strength, Military-Grade Aluminum Body',
    body: 'A lighter, corrosion-resistant body over a fully boxed steel frame — tougher where it counts, efficient where it matters.',
  },
  {
    title: 'Aircraft-Inspired Interior',
    body: 'Premium materials, a flat-fold work surface, and Max Recline seats turn the cabin into a mobile office or rest stop.',
  },
]

const trims = ['XLT', 'Lariat', 'King Ranch®', 'Platinum', 'Tremor®', 'Raptor R']

export default function Design() {
  return (
    <section
      id="design"
      className="relative border-t border-steel-800 bg-steel-900 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Visual panel */}
          <div className="relative order-last lg:order-first">
            <div className="relative overflow-hidden rounded-3xl border border-steel-800 bg-gradient-to-br from-steel-950 to-steel-900 p-8 sm:p-10">
              <div className="bg-grid absolute inset-0 opacity-50" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-ignite-500/20 blur-3xl" />

              <div className="relative">
                <p className="font-display text-sm uppercase tracking-[0.25em] text-steel-400">
                  Dimensions
                </p>
                <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7">
                  {[
                    ['Wheelbase', '157.2 in'],
                    ['Bed Length', '6.5 ft'],
                    ['Ground Clearance', '9.4 in'],
                    ['Max Payload', '2,440 lbs'],
                    ['Fuel Economy', '25 MPG hwy'],
                    ['Seating', 'Up to 6'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {v}
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-wider text-steel-400">
                        {k}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9 border-t border-steel-800 pt-6">
                  <p className="text-xs uppercase tracking-wider text-steel-400">
                    Available Trims
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {trims.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-steel-700 bg-steel-950/70 px-3 py-1 text-xs font-medium text-steel-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copy panel */}
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-ignite-400">
              Design Highlights
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              Bold lines. Serious substance.
            </h2>
            <p className="mt-4 text-steel-300">
              The 2026 F-150 looks the part because every contour earns its keep.
              Engineered aerodynamics, rugged proportions, and a refined cabin
              come together in a truck that means business.
            </p>

            <ul className="mt-8 space-y-5">
              {highlights.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-md bg-ignite-500/15 text-ignite-400">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{h.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-steel-400">
                      {h.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
