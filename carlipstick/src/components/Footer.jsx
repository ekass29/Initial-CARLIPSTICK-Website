export default function Footer() {
  return (
    <footer
      className="
      bg-zinc-950
      border-t
      border-red-900/20
      py-12
      "
    >
      <div
        className="
        max-w-[1600px]
        mx-auto
        px-8
        text-center
        "
      >
        {/* Brand Name */}

        <h2
          className="
          text-4xl
          md:text-5xl
          font-black
          tracking-[0.15em]
          "
        >
          <span className="text-red-600">
            CAR
          </span>

          <span className="text-white">
            LIPSTICK
          </span>
        </h2>

        {/* Tagline */}

        <p
          className="
          text-gray-400
          mt-6
          text-lg
          "
        >
          Drive Clean. Drive Bold.
        </p>

        {/* Divider */}

        <div
          className="
          w-24
          h-[2px]
          bg-red-600
          mx-auto
          mt-8
          "
        ></div>

        {/* Copyright */}

        <p
          className="
          text-gray-500
          mt-8
          text-sm
          "
        >
          © 2026 CARLIPSTICK. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}