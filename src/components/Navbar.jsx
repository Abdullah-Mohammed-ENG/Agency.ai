import { useState } from 'react'
import assets from '../assets/assets'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#our-work' },
  { label: 'Testimonial', href: '#home' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isDark = theme === 'dark'

  return (
    <header className="relative z-30 w-full bg-white transition-colors duration-200 dark:bg-[#0B0F19]">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 sm:px-10 xl:pl-[147px] xl:pr-[173px]">
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src={isDark ? assets.logo_dark : assets.logo}
            alt="agency.ai"
            className="h-[31px] w-auto select-none"
          />
        </a>

        <nav className="hidden items-center gap-[38px] md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-[#475569] transition-colors hover:text-[#5044E5] dark:text-[#CBD5E1] dark:hover:text-[#818CF8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#111827] dark:text-[#E2E8F0] dark:hover:border-[#475569]"
          >
            {isDark ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className="inline-flex h-[46px] w-[160px] items-center justify-center gap-2.5 rounded-full bg-[#5044E5] text-[15px] font-medium text-white transition-opacity hover:opacity-95"
          >
            <span>Connect</span>
            <img src={assets.arrow_icon} alt="" className="h-[11px] w-[14px]" />
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] dark:border-[#334155] dark:bg-[#111827] dark:text-[#E2E8F0]"
          >
            {isDark ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] dark:border-[#334155]"
          >
            <img
              src={
                mobileOpen
                  ? assets.close_icon
                  : isDark
                    ? assets.menu_icon_dark
                    : assets.menu_icon
              }
              alt=""
              className={`h-5 w-5 ${mobileOpen && isDark ? 'invert' : ''}`}
            />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#F1F5F9] bg-white px-6 py-4 dark:border-[#1E293B] dark:bg-[#0B0F19] md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-[15px] font-medium text-[#475569] dark:text-[#CBD5E1]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-[46px] w-[160px] items-center justify-center gap-2.5 rounded-full bg-[#5044E5] text-[15px] font-medium text-white"
            >
              <span>Connect</span>
              <img src={assets.arrow_icon} alt="" className="h-[11px] w-[14px]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
