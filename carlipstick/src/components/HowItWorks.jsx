import {
  FaHandSparkles,
  FaSprayCan,
  FaShower,
  FaCar
} from "react-icons/fa";

const steps = [
  {
    icon: <FaHandSparkles />,
    title: "Choose Product"
  },

  {
    icon: <FaSprayCan />,
    title: "Apply Product"
  },

  {
    icon: <FaShower />,
    title: "Wipe & Clean"
  },

  {
    icon: <FaCar />,
    title: "Showroom Finish"
  }
];

export default function HowItWorks() {
  return (
    <section className="bg-black pb-24">

      <div className="max-w-[1600px] mx-auto px-8">

        <div className="text-center mb-16">

          <p className="text-red-500 uppercase tracking-[5px]">
            How It Works
          </p>

          <h2 className="text-white text-5xl font-bold mt-4">
            Simple. Effective. Professional.
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step, index) => (

            <div
              key={index}
              className="
              bg-zinc-950
              border
              border-red-900/20
              rounded-2xl
              p-8
              text-center
              hover:border-red-500
              transition-all
              "
            >

              <div className="text-red-500 text-6xl flex justify-center">

                {step.icon}

              </div>

              <h3 className="text-white text-xl font-semibold mt-6">

                {step.title}

              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}