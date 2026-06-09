export default function ProductCard({ product }) {

  // Prevent crash if product is missing

  if (!product) {
    return null;
  }

  // Convert category names

  const categoryLabel =
    product.category === "CARCARE"
      ? "Car Care"
      : product.category === "HOMECARE"
      ? "Home Care"
      : product.category;

  return (
    <div
      className="
      premium-card
      overflow-hidden
      h-full
      flex
      flex-col
      bg-black
      rounded-3xl
      "
    >
      {/* Product Image */}

      <div
        className="
        h-[380px]
        bg-black
        flex
        items-center
        justify-center
        p-4
        overflow-hidden
        "
      >
        <img
          src={product.image}
          alt={product.name}
          className="
          h-full
          w-full
          object-contain
          transition-transform
          duration-500
          hover:scale-105
          "
        />
      </div>

      {/* Product Details */}

      <div className="p-6 flex flex-col flex-grow">

        {/* Category */}

        <span
          className="
          text-red-500
          text-sm
          font-semibold
          uppercase
          tracking-wide
          "
        >
          {categoryLabel}
        </span>

        {/* Product Name */}

        <h3
          className="
          text-white
          text-xl
          font-bold
          mt-2
          leading-tight
          min-h-[56px]
          "
        >
          {product.name}
        </h3>

        {/* Price */}

        <p
          className="
          text-red-500
          text-2xl
          font-bold
          mt-2
          "
        >
          {product.price}
        </p>

        {/* Button */}

        <a
          href={`https://wa.me/918218107458?text=Hi, I am interested in ${product.name}`}
          target="_blank"
          rel="noreferrer"
          className="
          primary-btn
          block
          text-center
          mt-5
          "
        >
          Enquire Now
        </a>

      </div>
    </div>
  );
}