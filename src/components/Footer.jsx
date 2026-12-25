import { useState } from 'react'
import assets from '../assets/assets'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#our-work' },
  { label: 'Testimonial', href: '#home' },
]

const socialLinks = [
  { name: 'Facebook', icon: assets.facebook_icon, href: '#home' },
  { name: 'Twitter', icon: assets.twitter_icon, href: '#home' },
  { name: 'Instagram', icon: assets.instagram_icon, href: '#home' },
  { name: 'LinkedIn', icon: assets.linkedin_icon, href: '#home' },
]

export default function Footer({ theme }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const isDark = theme === 'dark'

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3500)
  }

  return (
    <footer className="w-full bg-[#F9FBFF] transition-colors duration-200 dark:bg-[#070A12]">
      <div className="mx-auto flex min-h-[350px] max-w-[1440px] flex-col justify-between px-6 pt-[58px] pb-[28px] sm:px-10 xl:pl-[147px] xl:pr-[173px]">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="max-w-[390px]">
            <a href="#home" className="inline-block">
              <img
                src={isDark ? assets.logo_dark : assets.logo}
                alt="agency.ai"
                className="h-[31px] w-auto select-none"
              />
            </a>
            <p className="mt-[22px] text-[14px] font-medium leading-[22px] text-[#64748B] dark:text-[#94A3B8]">
              From strategy to execution, we craft digital solutions that move
              your business forward.
            </p>
            <nav className="mt-[26px] flex flex-wrap items-center gap-[32px]">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[14px] font-medium text-[#475569] transition-colors hover:text-[#5044E5] dark:text-[#CBD5E1] dark:hover:text-[#818CF8]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right column */}
          <div className="w-full max-w-[420px]">
            <h3 className="text-[16px] font-semibold leading-[24px] text-[#3B3B3B] dark:text-white">
              Subscribe to our newsletter
            </h3>
            <p className="mt-[10px] text-[14px] font-medium leading-[21px] text-[#64748B] dark:text-[#94A3B8]">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-[22px] flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-[46px] flex-1 rounded-[8px] border border-[#CBD5E1] bg-white px-4 text-[14px] font-medium text-[#3B3B3B] placeholder-[#94A3B8] outline-none focus:border-[#5044E5] dark:border-[#334155] dark:bg-[#111827] dark:text-white dark:placeholder-[#64748B]"
              />
              <button
                type="submit"
                className="h-[46px] shrink-0 cursor-pointer rounded-[8px] bg-[#5044E5] px-7 text-[14px] font-medium text-white transition-opacity hover:opacity-95"
              >
                Susbcribe
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[13px] font-medium text-[#5044E5] dark:text-[#818CF8]">
                Subscribed!
              </p>
            )}
          </div>
        </div>

        {/* Divider and bottom bar at y≈4249 */}
        <div className="mt-12 border-t border-[#E2E8F0] pt-[24px] dark:border-[#1E293B]">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-[14px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              Copyright 2025 © agency.ai  -  All Right Reserved.
            </p>

            <div className="flex items-center gap-[20px]">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="opacity-75 transition-opacity hover:opacity-100"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="h-[18px] w-[18px] object-contain dark:brightness-0 dark:invert"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
