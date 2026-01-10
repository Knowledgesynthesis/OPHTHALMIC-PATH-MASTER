import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon, Eye } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/store/theme'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/normal', label: 'Anatomy' },
  { path: '/specimen', label: 'Specimen' },
  { path: '/cornea', label: 'Cornea' },
  { path: '/conjunctiva', label: 'Conjunctiva' },
  { path: '/uvea', label: 'Uvea' },
  { path: '/retina', label: 'Retina' },
  { path: '/tumors', label: 'Tumors' },
  { path: '/lens', label: 'Lens' },
  { path: '/optic-nerve', label: 'Optic Nerve' },
  { path: '/orbit', label: 'Orbit' },
  { path: '/pediatric', label: 'Pediatric' },
  { path: '/ihc-molecular', label: 'IHC/Molecular' },
  { path: '/pitfalls', label: 'Pitfalls' },
  { path: '/cases', label: 'Cases' },
  { path: '/assessment', label: 'Assessment' },
  { path: '/settings', label: 'Settings' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, toggleTheme } = useThemeStore()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center" style={{ width: '100%', maxWidth: '1152px', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}>
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <Eye className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">Ophthalmic Path Master</span>
          <span className="sm:hidden">OPM</span>
        </Link>

        <div className="flex-1" />

        {/* Desktop Navigation - Scroll Area */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-[60vw] px-2">
          {navItems.slice(1, -1).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm px-2 py-1 rounded-md whitespace-nowrap transition-colors',
                location.pathname === item.path
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 ml-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden border-t border-border bg-background">
          <div className="grid grid-cols-2 gap-2" style={{ width: '100%', maxWidth: '1152px', marginLeft: 'auto', marginRight: 'auto', padding: '1rem' }}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  'text-sm px-3 py-2 rounded-md transition-colors',
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
