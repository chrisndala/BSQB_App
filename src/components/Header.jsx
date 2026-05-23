import { NavLink, Link } from 'react-router-dom'

const nav = [
  { to: '/services', label: 'Services' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/contact', label: 'Contact' },
]

export default function Header(){
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200">
      <div className="container-max flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="BSQB logo" className="h-8 w-8" />
          <span className="font-bold tracking-tight text-primary">BSQB</span>
        </Link>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6">
            {nav.map(n => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({isActive}) =>
                  `text-sm font-medium ${isActive ? 'text-primary' : 'text-slate-600 hover:text-slate-900'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          {/*<a href="/contact" className="btn-primary text-sm">Get a quote</a>*/}
        </div>
      </div>
    </header>
  )
}
