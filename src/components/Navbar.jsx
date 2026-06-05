import { useEffect, useState } from 'react'
import { MenuIcon } from './Icons'

const links = [
  { label: 'Performance', href: '#performance' },
  { label: 'Features', href: '#features' },
  { label: 'Design', href: '#design' },
  { label: 'Build', href: '#cta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-steel-800/80 bg-steel-950/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-ignite-500 font-display text-lg font-bold text-white shadow-lg shadow-ignite-500/30">
            F
          </span>
          <span className="font-display text-xl font-bold tracking-wide text-white">
            F-150 <span className="text-steel-400">/ 2026</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-steel-300 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden rounded-md bg-ignite-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-ignite-500/25 transition hover:bg-ignite-400 sm:block"
          >
            Build &amp; Price
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-md border border-steel-700 text-steel-200 md:hidden"
            aria-label="Toggle menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-steel-800 bg-steel-950/95 px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-steel-200 hover:bg-steel-800"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
