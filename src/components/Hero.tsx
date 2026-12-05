import PoweredBy from "./PoweredBy"

function ScreenAccents() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-[30%]"
      viewBox="0 0 200 300"
      preserveAspectRatio="none"
    >
      <path d="M200 0h-50L0 150l150 150h50z" fill="#E8E0D2" />
      <path d="M200 35h-12L98 150l90 115h12z" fill="#FF5A1F" />
    </svg>
  )
}

function DeviceArtwork() {
  return (
    <figure
      aria-label="Digital products shown on a smartphone and desktop display"
      className="relative mx-auto h-[240px] w-full max-w-[560px] sm:h-[370px] md:h-[380px] xl:ml-[-120px] xl:mr-0 xl:h-[520px] xl:max-w-[680px] xl:w-[calc(100%_+_120px)]"
    >
      <div className="absolute right-0 top-[10%] aspect-[1.6] w-[95%] rounded-[14px] bg-[#171716] p-[6px] shadow-[0_22px_42px_rgba(23,23,22,0.19)] ring-1 ring-inset ring-[#4a4944] sm:rounded-[18px] sm:p-[8px]">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[2px] z-10 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#77746e]"
        />
        <div className="relative h-full w-full overflow-hidden rounded-[9px] bg-porcelain ring-1 ring-inset ring-black/10 sm:rounded-[12px]">
          <ScreenAccents />
          <div className="absolute left-[36%] top-1/2 z-10 w-[60%] -translate-y-1/2 md:left-[32%] md:w-[64%] xl:left-[26%] xl:w-[68%]">
            <p className="m-0 font-sans text-[clamp(18px,2.2vw,32px)] font-bold leading-[0.98] tracking-[-0.055em] text-charcoal">
              <span className="block whitespace-nowrap">WE CREATE</span>
              <span className="mt-[0.1em] block whitespace-nowrap text-muted">
                WEBSITES
              </span>
            </p>
            <span className="mt-3 block h-[4px] w-[72px] bg-orange-primary sm:mt-4 sm:h-[5px] sm:w-[88px]" />
          </div>
        </div>
      </div>

      <div className="absolute -left-[14px] top-[23%] z-20 aspect-[0.52] min-w-[78px] w-[26%] max-w-[150px] rounded-[28px] bg-[#171716] p-[5px] shadow-[0_22px_40px_rgba(23,23,22,0.23)] ring-1 ring-inset ring-[#4a4944] sm:left-0 sm:top-[22%] sm:aspect-[0.47] sm:w-[24%] sm:min-w-[108px] sm:rounded-[32px] sm:p-[6px] md:top-[35%] md:w-[20%] xl:top-[35%] xl:w-[19%]">
        <span
          aria-hidden="true"
          className="absolute -right-[2px] top-[29%] z-20 h-[24px] w-[3px] rounded-r-sm bg-[#5b5953]"
        />
        <div className="relative h-full w-full overflow-hidden rounded-[23px] bg-porcelain ring-1 ring-inset ring-black/10 sm:rounded-[27px]">
          <ScreenAccents />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[7px] z-20 h-[7px] w-[31%] -translate-x-1/2 rounded-full bg-[#171716]"
          />
          <div className="absolute left-[5%] top-1/2 z-10 w-[90%] -translate-y-1/2">
            <p className="m-0 font-sans text-[clamp(10px,3vw,15px)] font-bold leading-[1.03] tracking-[-0.045em] text-charcoal">
              <span className="block whitespace-nowrap">WE CREATE</span>
              <span className="mt-[0.18em] block text-muted">MOBILE</span>
              <span className="block text-muted">APPS</span>
            </p>
            <span className="mt-2 block h-[3px] w-[34px] bg-orange-primary" />
          </div>
        </div>
      </div>

      <figcaption className="sr-only">
        A desktop display reads “We create websites”; a smartphone in front
        reads “We create mobile apps”.
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white"
    >
      <div className="mx-auto flex w-full max-w-none flex-col overflow-hidden bg-white">
        <div className="flex flex-1 flex-col items-start gap-2 px-6 pb-4 pt-24 sm:px-10 md:px-12 xl:grid xl:grid-cols-[1.05fr_0.95fr] xl:gap-0 xl:pb-6 xl:pt-[clamp(88px,12vh,112px)] lg:px-[5.5%]">
          <div
            className="relative z-10 max-w-[520px] animate-[fadeSlideIn_0.6s_ease_both] xl:pt-[clamp(44px,6vh,56px)]"
            style={{ animationDelay: "0.1s" }}
          >
            <h1
              id="hero-heading"
              className="mb-6 text-[clamp(40px,5.1vw,68px)] font-medium leading-[1.04] tracking-[-0.035em] text-[#292824]"
            >
              Your next stage
              <br />
              of growth starts
              <br />
              here.
            </h1>
            <p className="max-w-[430px] text-base leading-[1.7] text-[#55534e] sm:text-lg">
              We help businesses and institutions solve meaningful challenges,
              seize new opportunities and move forward through technology.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-orange-primary px-5 py-3 font-sans text-sm font-semibold text-charcoal no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ee4d16] hover:shadow-[0_6px_16px_rgba(255,90,31,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-2 w-full animate-[fadeIn_0.6s_ease_both] motion-reduce:animate-none xl:mt-0">
            <DeviceArtwork />
          </div>
        </div>
      </div>
      <PoweredBy />
    </section>
  )
}
