import assets from '../assets/assets'

const services = [
  {
    title: 'Advertising',
    description:
      'We turn bold ideas into powerful digital solutions that connect, engage...',
    icon: assets.ads_icon,
    highlighted: false,
  },
  {
    title: 'Content marketing',
    description:
      'We turn bold ideas into powerful digital solutions that connect, engage and...',
    icon: assets.marketing_icon,
    highlighted: true,
  },
  {
    title: 'Content writing',
    description:
      'We turn bold ideas into powerful digital solutions that connect...',
    icon: assets.content_icon,
    highlighted: false,
  },
  {
    title: 'Social media',
    description:
      'We turn bold ideas into powerful digital solutions that connect, engage...',
    icon: assets.social_icon,
    highlighted: false,
  },
]

export default function Services({ theme }) {
  const isDark = theme === 'dark'

  return (
    <section
      id="services"
      className="relative mx-auto max-w-[1440px] px-6 pt-[96px] xl:px-0 xl:pt-[122px]"
    >
      {/* Soft pink/lilac glow entering from the left between hero and services */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[180px] -left-[220px] -z-10 h-[620px] w-[620px] rounded-full opacity-70 blur-[90px] dark:opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 180, 232, 0.38) 0%, rgba(196, 181, 253, 0.22) 45%, rgba(255, 255, 255, 0) 75%)',
        }}
      />

      <div className="flex flex-col items-center text-center">
        <h2 className="text-[32px] font-semibold leading-[44px] text-[#3B3B3B] dark:text-white sm:text-[36px]">
          How can we help?
        </h2>
        <p className="mt-[18px] max-w-[510px] text-[16px] font-medium leading-[26px] text-[#8A8E9B] dark:text-[#94A3B8]">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      {/* 2x2 grid: cols at x=223 and x=733 (gap 27px), rows at y=1634 and y=1823 (gap 39px) */}
      <div className="mx-auto mt-[56px] grid max-w-[993px] grid-cols-1 gap-x-[27px] gap-y-[30px] md:grid-cols-2 xl:mt-[64px] xl:gap-y-[39px]">
        {services.map((service) => (
          <div
            key={service.title}
            style={
              service.highlighted
                ? {
                    backgroundImage: isDark
                      ? 'linear-gradient(#111827, #111827), linear-gradient(90deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)'
                      : 'linear-gradient(#ffffff, #ffffff), linear-gradient(90deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)',
                    backgroundOrigin: 'border-box',
                    backgroundClip: 'padding-box, border-box',
                  }
                : undefined
            }
            className={
              service.highlighted
                ? 'flex min-h-[150px] w-full items-center gap-6 rounded-[10px] border-[1.5px] border-transparent px-7 py-6 shadow-[0_14px_40px_rgba(80,68,229,0.08)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.4)] xl:h-[150px] xl:w-[483px]'
                : 'flex min-h-[150px] w-full items-center gap-6 rounded-[10px] border border-[#F1F5F9] bg-white px-7 py-6 shadow-[0_14px_40px_rgba(80,68,229,0.06)] dark:border-[#1E293B] dark:bg-[#111827] dark:shadow-[0_14px_40px_rgba(0,0,0,0.35)] xl:h-[150px] xl:w-[483px]'
            }
          >
            <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full border border-[#EEF2FF] bg-[#F6F8FF] dark:border-[#1E293B] dark:bg-[#1E293B]/70">
              <img
                src={service.icon}
                alt={service.title}
                className="h-[44px] w-[44px] object-contain"
              />
            </div>

            <div className="text-left">
              <h3 className="text-[18px] font-bold leading-[24px] text-[#3B3B3B] dark:text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-[14px] font-medium leading-[21px] text-[#8A8E9B] dark:text-[#94A3B8]">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
