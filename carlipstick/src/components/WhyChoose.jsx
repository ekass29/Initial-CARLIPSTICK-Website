import {
  FaShieldAlt,
  FaSprayCan,
  FaCar,
  FaAward,
  FaCheckCircle,
  FaBolt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Advanced Protection",
    desc: "Protects paint, plastic and interiors."
  },
  {
    icon: <FaSprayCan />,
    title: "Showroom Shine",
    desc: "Premium finish every time."
  },
  {
    icon: <FaCar />,
    title: "Deep Cleaning",
    desc: "Removes dirt, grease and stains."
  },
  {
    icon: <FaAward />,
    title: "Professional Formula",
    desc: "Trusted by enthusiasts."
  },
  {
    icon: <FaCheckCircle />,
    title: "Safe On Surfaces",
    desc: "Gentle yet effective."
  },
  {
    icon: <FaBolt />,
    title: "Easy Application",
    desc: "Quick results in minutes."
  }
];

export default function WhyChoose() {
  return (
    <section id="whychoose" className="scroll-mt-20">

      <div className="max-w-[1600px] mx-auto px-8">

        <div className="text-center mb-16">

          <p className="text-red-500 uppercase tracking-[5px] mt-4">
            Why Choose Us
          </p>

          <h2 className="text-white text-5xl font-bold mt-2">
            Why Choose CARLIPSTICK?
          </h2>

          <p className="text-gray-400 mt-4">
            Complete Care. Maximum Performance.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="
              bg-zinc-950
              border
              border-red-900/20
              rounded-2xl
              p-8
              hover:border-red-500
              hover:-translate-y-2
              transition-all
              duration-300
              "
            >

              <div className="text-red-500 text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-white text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}