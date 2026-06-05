import { ArrowRight } from './Icons'

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-steel-800 bg-steel-950 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ignite-500/15 blur-[150px]" />
        <div className="bg-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
          Your next F-150 starts here
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-steel-300 sm:text-lg">
          Configure your 2026 Ford F-150, estimate your payment, and find
          available inventory at a dealer near you.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-md bg-ignite-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-ignite-500/30 transition hover:bg-ignite-400"
          >
            Build &amp; Price
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-md border border-steel-700 bg-steel-900/60 px-8 py-4 text-sm font-semibold text-steel-100 transition hover:border-steel-500 hover:bg-steel-800"
          >
            Schedule a Test Drive
          </a>
        </div>

        <p className="mt-8 text-xs text-steel-500">
          Starting MSRP $38,565*. Excludes destination, taxes, title, and fees.
        </p>
      </div>
    </section>
  )
}
