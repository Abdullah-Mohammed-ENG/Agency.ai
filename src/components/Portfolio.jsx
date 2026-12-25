import assets from '../assets/assets'

const projects = [
  {
    title: 'Mobile app marketing',
    description:
      'We turn bold ideas into powerful digital solutions that connect...',
    image: assets.work_mobile_app,
  },
  {
    title: 'Dashboard management',
    description:
      'We turn bold ideas into powerful digital solutions that connect...',
    image: assets.work_dashboard_management,
  },
  {
    title: 'Fitness app promotion',
    description:
      'We turn bold ideas into powerful digital solutions that connect...',
    image: assets.work_fitness_app,
  },
]

export default function Portfolio() {
  return (
    <section
      id="our-work"
      className="mx-auto max-w-[1440px] px-6 pt-[96px] xl:px-0 xl:pt-[111px]"
    >
      <div className="flex flex-col items-center text-center">
        <h2 className="text-[32px] font-semibold leading-[44px] text-[#3B3B3B] dark:text-white sm:text-[36px]">
          Our latest work
        </h2>
        <p className="mt-[18px] max-w-[510px] text-[16px] font-medium leading-[26px] text-[#8A8E9B] dark:text-[#94A3B8]">
          Browse our portfolio of innovative digital projects that showcase
          creativity, performance, and results.
        </p>
      </div>

      {/* 3 thumbnails at y=2275, starting at x=218, 565, 912 (320 x 217, 27px gap) */}
      <div className="mx-auto mt-[56px] grid max-w-[1014px] grid-cols-1 gap-[27px] md:grid-cols-3 xl:mt-[75px]">
        {projects.map((project) => (
          <article key={project.title} className="flex flex-col">
            <div className="overflow-hidden rounded-[8px] xl:h-[217px] xl:w-[320px]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <h3 className="mt-4 text-left text-[16px] font-bold leading-[22px] text-[#3B3B3B] dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1.5 text-left text-[12px] font-medium leading-[18px] text-[#8A8E9B] dark:text-[#94A3B8]">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
