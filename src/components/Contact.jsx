import { useState } from 'react'
import assets from '../assets/assets'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-6 pt-[96px] pb-[110px] xl:px-0 xl:pt-[145px] xl:pb-[141px]"
    >
      <div className="flex flex-col items-center text-center">
        <h2 className="text-[32px] font-semibold leading-[44px] text-[#3B3B3B] dark:text-white sm:text-[36px]">
          Reach out to us
        </h2>
        <p className="mt-[18px] max-w-[510px] text-[16px] font-medium leading-[26px] text-[#8A8E9B] dark:text-[#94A3B8]">
          Ready to grow your brand? Let’s connect and build something
          exceptional together.
        </p>
      </div>

      {/* Form 644px wide, starting at x≈389 */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-[56px] max-w-[644px] xl:mt-[72px]"
      >
        <div className="grid grid-cols-1 gap-[28px] sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[14px] font-medium text-[#3B3B3B] dark:text-[#E2E8F0]"
            >
              Your name
            </label>
            <div className="flex h-[51px] items-center gap-3 rounded-[8px] border border-[#CBD5E1] bg-white px-4 focus-within:border-[#5044E5] dark:border-[#334155] dark:bg-[#111827]">
              <img
                src={assets.person_icon}
                alt=""
                className="h-[16px] w-[16px] shrink-0 opacity-65 dark:invert dark:opacity-75"
              />
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter your name"
                className="w-full bg-transparent text-[14px] font-medium text-[#3B3B3B] placeholder-[#94A3B8] outline-none dark:text-white dark:placeholder-[#64748B]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[14px] font-medium text-[#3B3B3B] dark:text-[#E2E8F0]"
            >
              Email id
            </label>
            <div className="flex h-[51px] items-center gap-3 rounded-[8px] border border-[#CBD5E1] bg-white px-4 focus-within:border-[#5044E5] dark:border-[#334155] dark:bg-[#111827]">
              <img
                src={assets.email_icon}
                alt=""
                className="h-[16px] w-[16px] shrink-0 opacity-65 dark:invert dark:opacity-75"
              />
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="Enter your email"
                className="w-full bg-transparent text-[14px] font-medium text-[#3B3B3B] placeholder-[#94A3B8] outline-none dark:text-white dark:placeholder-[#64748B]"
              />
            </div>
          </div>
        </div>

        <div className="mt-[22px]">
          <label
            htmlFor="contact-message"
            className="mb-2 block text-[14px] font-medium text-[#3B3B3B] dark:text-[#E2E8F0]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            required
            value={formData.message}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Enter your message"
            className="h-[149px] w-full resize-none rounded-[8px] border border-[#CBD5E1] bg-white p-4 text-[14px] font-medium text-[#3B3B3B] placeholder-[#94A3B8] outline-none focus:border-[#5044E5] dark:border-[#334155] dark:bg-[#111827] dark:text-white dark:placeholder-[#64748B]"
          />
        </div>

        <div className="mt-[27px] flex items-center gap-4">
          <button
            type="submit"
            className="inline-flex h-[46px] w-[134px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#5044E5] text-[15px] font-medium text-white transition-opacity hover:opacity-95"
          >
            <span>Submit</span>
            <img src={assets.arrow_icon} alt="" className="h-[11px] w-[14px]" />
          </button>

          {submitted && (
            <span className="text-[14px] font-medium text-[#5044E5] dark:text-[#818CF8]">
              Thanks! We will be in touch soon.
            </span>
          )}
        </div>
      </form>
    </section>
  )
}
