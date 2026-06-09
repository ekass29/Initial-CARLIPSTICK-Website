import ProductSlider from "./ProductSlider";

export default function Products() {
  return (
    <section
      id="products"
      className="
      bg-zinc-950
      py-24
      pb-32
      scroll-mt-24
      "
    >
      <div className="max-w-[1600px] mx-auto px-8">

        {/* Section Heading */}

        <div className="text-center mb-8">

          <p
            className="
            text-red-500
            uppercase
            tracking-[5px]
            mb-2
            "
          >
            Premium Collection
          </p>

          <h2
            className="
            text-white
            text-5xl
            font-bold
            mt-4
            "
          >
            Our Product Range
          </h2>

          {/* Extra spacing added here */}

          <p
            className="
            text-gray-400
            text-lg
            mt-8
            max-w-3xl
            mx-auto
            "
          >
            Premium Car Care & Home Care Solutions
            designed to deliver showroom shine,
            deep cleaning, long-lasting protection
            and professional detailing results.
          </p>

        </div>

        {/* Product Categories */}

        <ProductSlider />

      </div>
    </section>
  );
}