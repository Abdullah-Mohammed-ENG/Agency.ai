import { teamData } from '../assets/assets'

export default function Team() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-[96px] xl:px-0 xl:pt-[148px]">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-[32px] font-semibold leading-[44px] text-[#3B3B3B] dark:text-white sm:text-[36px]">
          Meet the team
        </h2>
        <p className="mt-[18px] max-w-[510px] text-[16px] font-medium leading-[26px] text-[#8A8E9B] dark:text-[#94A3B8]">
          A passionate team of digital experts dedicated to your brand’s
          success.
        </p>
      </div>

      {/* 4x2 grid starting at x≈236, y≈2948; cards ~219 x 84 px */}
      <div className="mx-auto mt-[56px] grid max-w-[968px] grid-cols-1 justify-items-center gap-x-[30px] gap-y-[26px] sm:grid-cols-2 lg:grid-cols-4 xl:mt-[100px]">
        {teamData.map((member) => (
          <div
            key={member.name}
            className="flex h-[84px] w-full max-w-[260px] items-center gap-3.5 rounded-[11px] border border-[#F1F5F9] bg-white px-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] dark:border-[#1E293B] dark:bg-[#111827] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)] xl:w-[219px]"
          >
            <img
              src={member.image}
              alt={member.name}
              className="h-[39px] w-[39px] shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 text-left">
              <p className="truncate text-[14px] font-semibold leading-[19px] text-[#3B3B3B] dark:text-white">
                {member.name}
              </p>
              <p
                style={{ fontFamily: '"DM Sans", sans-serif' }}
                className="mt-0.5 truncate text-[12px] font-normal leading-[16px] text-[#8A8E9B] dark:text-[#94A3B8]"
              >
                {member.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
