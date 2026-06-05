const columns = [
  {
    title: 'Vehicle',
    links: ['Performance', 'Features', 'Design', 'Trims & Pricing'],
  },
  {
    title: 'Shop',
    links: ['Build & Price', 'Inventory', 'Offers', 'Find a Dealer'],
  },
  {
    title: 'Owners',
    links: ['Manuals', 'FordPass®', 'Service', 'Warranty'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-steel-800 bg-steel-950">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-ignite-500 font-display text-lg font-bold text-white">
                F
              </span>
              <span className="font-display text-xl font-bold tracking-wide text-white">
                F-150 <span className="text-steel-400">/ 2026</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-steel-400">
              Built Ford Tough. Engineered to outwork, outsmart, and outlast —
              for the way you live and work.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-steel-400 transition-colors hover:text-ignite-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-steel-800 pt-6 text-xs text-steel-500 sm:flex-row">
          <p>© 2026 F-150 Concept Landing Page. For demonstration purposes only.</p>
          <p>
            Not affiliated with Ford Motor Company. Specs are illustrative.
          </p>
        </div>
      </div>
    </footer>
  )
}
