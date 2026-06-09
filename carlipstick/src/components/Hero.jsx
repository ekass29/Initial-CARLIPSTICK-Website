export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        scroll-mt-24
      "
    >
      {/* Background Image */}
      <img
        src="/f1-clo.png"
        alt="CARLIPSTICK"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          object-center
        "
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Gradient Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black
          via-black/70
          to-transparent
        "
      ></div>

      {/* Content */}
      <div
        className="
          relative
          z-10
          max-w-[1600px]
          mx-auto
          px-8
          lg:px-16
          min-h-screen
          flex
          items-center
        "
      >
        <div className="max-w-[650px]">
          {/* Tagline */}
          <p
            className="
              text-red-500
              uppercase
              tracking-[6px]
              font-semibold
              mt-4
            "
          ><p></p>
            PREMIUM CAR CARE SOLUTIONS
          </p>

          {/* Heading */}
          <h1
            className="
              text-white
              font-black
              leading-[0.9]
              text-5xl
              md:text-7xl
              xl:text-[95px]
            "
          >
            DRIVE
            <br />
            CLEAN.
            <br />

            <span className="text-red-600">
              DRIVE
              <br />
              BOLD.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              text-gray-300
              text-lg
              lg:text-xl
              leading-relaxed
              mt-8
            "
          >
            Premium car care products designed for enthusiasts
            who demand showroom shine, deep cleaning and
            long-lasting protection.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-5 mt-10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-white">Deep Cleaning</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-white">Advanced Protection</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-white">Showroom Shine</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-white">Long Lasting Results</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-12">
            <a
              href="#products"
              className="
                bg-red-600
                hover:bg-red-700
                text-white
                px-10
                py-4
                rounded-xl
                font-semibold
                transition-all
                duration-300
                shadow-[0_0_25px_rgba(220,38,38,0.35)]
              "
            >
              Explore Products
            </a>

            <a
              href="#contact"
              className="
                border
                border-white/30
                hover:border-red-500
                text-white
                px-10
                py-4
                rounded-xl
                font-semibold
                transition-all
                duration-300
              "
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}