import React, { useState, useEffect, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  Home,
  Compass,
  Plus,
  Bell,
  User,
  Search,
  Package,
  X,
  ChevronRight,
} from 'lucide-react'

export default function BottomNav() {
  const [reportOpen, setReportOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  const navItems = [
    { name: 'Home', to: '/', icon: Home },
    { name: 'Browse', to: '/items', icon: Compass },
    { name: 'Report', icon: Plus, isAction: true },
    { name: 'Alerts', to: '/alerts', icon: Bell },
    { name: 'Profile', to: '/profile', icon: User },
  ]

  // Report Menu Controls
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        setReportOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && reportOpen) {
        setReportOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [reportOpen])

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#FBF9F5]/95 backdrop-blur-md border-t border-[#EAE5DC] px-3 py-2 md:hidden shadow-lg">

      {/* Report Options */}
      {reportOpen && (
        <div
          ref={menuRef}
          id="mobile-report-options"
          className="absolute bottom-full left-3 right-3 mb-5 max-w-md mx-auto bg-white border border-[#EAE5DC] rounded-2xl shadow-xl p-3"
        >
          <div className="flex items-center justify-between px-2 py-2">
            <h3 className="font-semibold text-[#0C4E55]">
              Report an item
            </h3>

            <button
              type="button"
              aria-label="Close report options"
              onClick={() => {
                setReportOpen(false)
                buttonRef.current?.focus()
              }}
              className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <Link
            to="/report/lost"
            onClick={() => setReportOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#FBF9F5] transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EAF4F1] text-[#0C4E55] flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Report a lost item
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Find your missing belongings
              </p>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </Link>

          <div className="border-t border-[#EAE5DC] mx-3" />

          <Link
            to="/report/found"
            onClick={() => setReportOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#FBF9F5] transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EAF4F1] text-[#0C4E55] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Report a found item
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Help return a lost belonging
              </p>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </Link>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon

          // Center Report Button
          if (item.isAction) {
            return (
              <button
                key={item.name}
                ref={buttonRef}
                type="button"
                aria-expanded={reportOpen}
                aria-controls="mobile-report-options"
                onClick={() => setReportOpen((previous) => !previous)}
                className="flex flex-col items-center -mt-6 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0C4E55] rounded-lg"
              >
                <div className="w-12 h-12 rounded-full bg-[#0C4E55] text-white flex items-center justify-center shadow-lg shadow-[#0C4E55]/30 group-active:scale-95 transition-all">
                  {reportOpen ? (
                    <X className="w-6 h-6 stroke-[2.5]" />
                  ) : (
                    <Icon className="w-6 h-6 stroke-[2.5]" />
                  )}
                </div>

                <span className="text-[11px] font-semibold text-[#0C4E55] mt-1">
                  {item.name}
                </span>
              </button>
            )
          }

          // Normal Navigation Tabs
          return (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={() => setReportOpen(false)}
              className={({ isActive }) =>
                `flex flex-col items-center py-1 px-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0C4E55] rounded-lg ${
                  isActive
                    ? 'text-[#0C4E55] font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 mb-0.5 transition-transform ${
                      isActive
                        ? 'stroke-[2.5] scale-110'
                        : 'stroke-[1.75]'
                    }`}
                  />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}