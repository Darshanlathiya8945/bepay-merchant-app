import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Menu,
  Receipt,
  Link2,
  LinkIcon,
  Search,
  X,
  Wallet,
} from 'lucide-react'
import { NAV_ITEMS, isNavItemActive, ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/hooks/useToast'

const ICONS: Record<string, typeof LayoutDashboard> = {
  Dashboard: LayoutDashboard,
  Transactions: Receipt,
  'Payment Links': LinkIcon,
  'Create Payment Link': Link2,
}

interface DashboardLayoutProps {
  title: string
  children: React.ReactNode
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const sidebarRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  const handleGlobalSearch = (event: React.FormEvent) => {
    event.preventDefault()
    const query = globalSearch.trim()
    if (!query) {
      showToast('Enter a search term to find transactions.', 'info')
      return
    }

    navigate(`${ROUTES.transactions}?search=${encodeURIComponent(query)}`)
  }

  const handleWithdraw = () => {
    showToast(
      'Withdrawals are not available in this sandbox demo.',
      'info',
    )
  }

  useEffect(() => {
    if (!mobileOpen) return

    closeButtonRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMobileMenu()
        return
      }

      if (e.key !== 'Tab' || !sidebarRef.current) return

      const focusable = sidebarRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen, closeMobileMenu])

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav aria-label="Main navigation">
      <ul className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.label]
          const isActive = isNavItemActive(item.path, location.pathname)

          return (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={onNavigate}
                className={cn(
                  'flex items-center gap-3 rounded-bepay-button px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-bepay-sidebar-active text-bepay-text-inverse'
                    : 'text-bepay-text-subtle hover:bg-bepay-sidebar-active/60 hover:text-bepay-text-inverse',
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )

  return (
    <div className="min-h-screen bg-bepay-app">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-bepay-button focus:bg-bepay-success focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}

      <aside
        id="mobile-sidebar"
        ref={sidebarRef}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[var(--bepay-sidebar-width)] flex-col bg-bepay-sidebar',
          'transition-transform duration-200 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
        aria-label="Sidebar navigation"
        {...(mobileOpen
          ? { role: 'dialog', 'aria-modal': true, 'aria-label': 'Mobile navigation menu' }
          : {})}
      >
        <div className="flex h-16 items-center gap-2 border-b border-bepay-border-dark px-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-bepay-button bg-bepay-card-dark">
            <Wallet className="h-5 w-5 text-bepay-text-inverse" aria-hidden />
          </div>
          <div>
            <p className="text-sm font-bold text-bepay-text-inverse">BePay</p>
            <p className="text-xs text-bepay-text-subtle">Merchant</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="ml-auto rounded-bepay-button p-2 text-bepay-text-subtle hover:bg-bepay-sidebar-active lg:hidden"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <NavLinks onNavigate={closeMobileMenu} />
        </div>
      </aside>

      <div className="lg:pl-[var(--bepay-sidebar-width)]">
        <div className="min-h-screen p-3 sm:p-4 lg:p-5">
          <div className="bepay-panel flex min-h-[calc(100vh-2.5rem)] flex-col overflow-hidden">
            {/* Header */}
            <header className="flex flex-wrap items-center gap-3 border-b border-bepay-border-subtle bg-bepay-card-dark px-4 py-3 sm:px-6 sm:py-4">
              <button
                ref={menuButtonRef}
                type="button"
                className="rounded-bepay-button p-2 text-bepay-text-inverse hover:bg-bepay-sidebar-active lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>

              <h1 className="bepay-page-title shrink-0">{title}</h1>

              <form onSubmit={handleGlobalSearch} className="relative ml-auto flex min-w-[200px] flex-1 items-center sm:max-w-sm lg:max-w-md">
                <label htmlFor="global-search" className="sr-only">
                  Search transactions
                </label>
                <Search
                  className="absolute left-3 h-4 w-4 text-bepay-text-subtle"
                  aria-hidden
                />
                <input
                  id="global-search"
                  type="search"
                  value={globalSearch}
                  onChange={(event) => setGlobalSearch(event.target.value)}
                  placeholder="Search transactions…"
                  className="w-full rounded-bepay-input border border-bepay-border-dark bg-bepay-sidebar py-2 pl-10 pr-3 text-sm text-bepay-text-inverse placeholder:text-bepay-text-subtle focus:border-bepay-success focus:outline-none focus:ring-2 focus:ring-bepay-success/30"
                />
              </form>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  className="bg-bepay-sidebar-active text-bepay-text-inverse hover:bg-bepay-card-dark"
                  onClick={() =>
                    showToast('Sandbox mode is active for this demo.', 'info')
                  }
                >
                  Sandbox
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="bg-bepay-panel touch-manipulation"
                  onClick={handleWithdraw}
                >
                  Withdraw
                </Button>
              </div>
            </header>

            {/* Page content */}
            <main
              id="main-content"
              className="flex-1 overflow-y-auto bg-bepay-panel p-4 sm:p-6 lg:p-8"
              tabIndex={-1}
            >
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
