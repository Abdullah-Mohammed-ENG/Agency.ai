import assets from '../assets/assets'

export default function Hero() {
  return (
    <section id="home" className="relative mx-auto max-w-[1440px] px-6 pt-[70px] xl:px-0 xl:pt-[98px]">
      {/* Soft blue/periwinkle glow behind the right side of the hero */}
      <img
        src={assets.bgImage1}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[140px] -right-[120px] -z-10 w-[860px] max-w-none select-none opacity-80 dark:opacity-25"
      />

      <div className="flex flex-col items-center text-center">
        {/* Trust pill at y≈182 */}
        <div className="inline-flex h-[36px] items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#334155] dark:bg-[#111827]/85">
          <img
            src={assets.group_profile}
            alt="Trusted users"
            className="h-[24px] w-auto object-contain"
          />
          <span className="text-[12px] font-medium text-[#475569] dark:text-[#CBD5E1]">
            Trusted by 10k+ people
          </span>
        </div>

        {/* Headline at y≈236 */}
        <h1 className="mt-[18px] max-w-[980px] text-[42px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#3B3B3B] dark:text-white sm:text-[62px] xl:text-[80px] xl:leading-[90px]">
          Turning imagination into
          <br />
          <span className="bg-gradient-to-r from-[#5044E5] to-[#42D6FF] bg-clip-text text-transparent">
            digital
          </span>{' '}
          impact.
        </h1>

        {/* Supporting paragraph */}
        <p className="mt-[26px] max-w-[474px] text-[16px] font-medium leading-[27px] text-[#8A8E9B] dark:text-[#94A3B8] sm:text-[18px]">
          Creating meaningful connections and turning big ideas into interactive
          digital experiences.
        </p>
      </div>

      {/* Hero photo at x=177, y=552 (1085 x 597, 45px radius) */}
      <div className="mt-[56px] xl:mt-[64px] xl:pl-[177px] xl:pr-[178px]">
        <div className="overflow-hidden rounded-[28px] xl:h-[597px] xl:w-[1085px] xl:rounded-[45px]">
          <img
            src={assets.hero_img}
            alt="Two coworkers collaborating at a bright table with a laptop"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  )
}
