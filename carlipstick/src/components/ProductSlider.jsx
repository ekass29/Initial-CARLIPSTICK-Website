import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductSlider() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const normalize = (category) =>
    category?.toUpperCase().replace(/\s/g, "");

  const carCareProducts = products.filter(
    (product) => normalize(product.category) === "CARCARE"
  );

  const homeCareProducts = products.filter(
    (product) => normalize(product.category) === "HOMECARE"
  );

  const shoeCareProducts = products.filter(
    (product) => normalize(product.category) === "SHOECARE"
  );

  return (
    <div>
      {/* Car Care */}
      <div className="mb-24">
        <div className="mb-10">
          <h3 className="text-white text-4xl font-bold border-l-4 border-red-600 pl-4">
            Car Care
          </h3>

          <p className="text-gray-400 mt-3">
            Professional detailing products for cleaning,
            protection, shine and long-lasting performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {carCareProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </div>

      {/* Home Care */}
      <div className="mb-24">
        <div className="mb-10">
          <h3 className="text-white text-4xl font-bold border-l-4 border-red-600 pl-4">
            Home Care
          </h3>

          <p className="text-gray-400 mt-3">
            Premium fragrances and cleaning solutions designed to
            keep your surroundings fresh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {homeCareProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </div>

      {/* Shoe Care */}
      <div className="mb-24">
        <div className="mb-10">
          <h3 className="text-white text-4xl font-bold border-l-4 border-red-600 pl-4">
            Shoe Care
          </h3>

          <p className="text-gray-400 mt-3">
            Specialized products for cleaning, conditioning and
            protecting your footwear.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {shoeCareProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </div>
    </div>
  );
}