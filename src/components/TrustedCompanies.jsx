import coinbase_logo from '../assets/coinbase_logo.png'
import google_logo from '../assets/google_logo.svg'
import rakuten_logo from '../assets/rakuten_logo.png'
import microsoft_logo from '../assets/microsoft_logo.png'
import airbnb_logo from '../assets/airbnb_logo.svg'
import zoom_logo from '../assets/zoom_logo.png'

const companies = [
  { name: 'Coinbase', logo: coinbase_logo, height: 'h-[24px]' },
  { name: 'Google', logo: google_logo, height: 'h-[28px]' },
  { name: 'Rakuten', logo: rakuten_logo, height: 'h-[24px]' },
  { name: 'Microsoft', logo: microsoft_logo, height: 'h-[24px]' },
  { name: 'Airbnb', logo: airbnb_logo, height: 'h-[28px]' },
  { name: 'Zoom', logo: zoom_logo, height: 'h-[22px]' },
]

export default function TrustedCompanies() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-6 pt-[76px] xl:px-[210px] xl:pt-[102px]">
      <p className="text-center text-[16px] font-medium text-[#475569] dark:text-[#94A3B8]">
        Trusted by Leading Companies
      </p>

      <div className="mt-[39px] flex flex-wrap items-center justify-center gap-x-10 gap-y-6 xl:justify-between">
        {companies.map((company) => (
          <img
            key={company.name}
            src={company.logo}
            alt={company.name}
            className={`${company.height} w-auto object-contain select-none dark:brightness-0 dark:invert dark:opacity-80`}
          />
        ))}
      </div>
    </section>
  )
}
