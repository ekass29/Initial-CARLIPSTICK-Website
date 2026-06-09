import {
  FaShieldAlt,
  FaTruck,
  FaStar,
  FaHeadset
} from "react-icons/fa";

export default function TrustBar() {
  return (
    <section className="bg-zinc-950 border-y border-red-900/30">

      <div className="max-w-[1600px] mx-auto px-8 py-10">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

          <div>
            <FaShieldAlt className="text-red-500 text-4xl mx-auto" />
            <h3 className="text-white mt-4 font-semibold">
              Premium Quality
            </h3>
          </div>

          <div>
            <FaTruck className="text-red-500 text-4xl mx-auto" />
            <h3 className="text-white mt-4 font-semibold">
              Fast Delivery
            </h3>
          </div>

          <div>
            <FaStar className="text-red-500 text-4xl mx-auto" />
            <h3 className="text-white mt-4 font-semibold">
              Top Rated
            </h3>
          </div>

          <div>
            <FaHeadset className="text-red-500 text-4xl mx-auto" />
            <h3 className="text-white mt-4 font-semibold">
              Customer Support
            </h3>
          </div>

        </div>

      </div>

    </section>
  );
}