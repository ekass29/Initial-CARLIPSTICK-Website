export default function About() {
  return (
    <section
      id="about"
      className="
      relative
      py-16
      bg-black
      overflow-hidden
      "
    >
      {/* Background Image */}

      <img
        src="/bbn.png"
        alt="CARLIPSTICK"
        className="
        absolute
        inset-0
        w-[180%]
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

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content Container */}

      <div
        className="
        max-w-[1600px]
        mx-auto
        px-8
        lg:px-16
        relative
        z-10
        "
      >
        <div
          className="
          grid
          lg:grid-cols-2
          gap-16
          items-center
          "
        >
          {/* Left Content */}

          <div>
            <p className="text-red-500 uppercase tracking-[6px] font-semibold">
              About CARLIPSTICK
            </p>

            <h2
              className="
              text-white
              text-5xl
              lg:text-7xl
              font-black
              mt-4
              leading-tight
              "
            >
              Crafted For
              <br />
              Automotive Excellence
            </h2>

            <p
              className="
              text-gray-400
              text-lg
              mt-8
              leading-relaxed
              max-w-xl
              "
            >
              CARLIPSTICK is a premium car care brand dedicated
              to providing high-performance cleaning, detailing
              and protection solutions.
              <br />
              <br />
              Inspired by racing precision and engineered for
              everyday enthusiasts, our products help maintain
              showroom-level appearance while protecting your
              vehicle from daily wear and tear.
            </p>
          </div>

          {/* Right Side */}

          <div className="relative flex justify-center items-center">

            {/* Red Glow */}

            <div
              className="
              absolute
              w-[700px]
              h-[700px]
              rounded-full
              bg-red-600/10
              blur-[120px]
              "
            ></div>
          </div>

        </div>
      </div>
    </section>
  );
}