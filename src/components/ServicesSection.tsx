import { FadeIn } from './FadeIn'
import { services } from '../data'

export function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <ul className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn key={service.num} delay={index * 0.1} y={30} as="li">
            <div
              className={`flex flex-col gap-3 border-t border-[rgba(12,12,12,0.15)] py-8 sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:py-12 ${
                index === services.length - 1 ? 'border-b' : ''
              }`}
            >
              <span
                className="shrink-0 font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.num}
              </span>
              <div>
                <h3
                  className="font-medium uppercase leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="mt-2 max-w-2xl font-light leading-relaxed opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </ul>
    </section>
  )
}
