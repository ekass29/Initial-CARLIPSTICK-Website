const images = [
  "/CC.png",
  "/CSP.png",
  "/CWP.png",
  "/DS.png",
  "/GA.png",
  "/JB.png",
  "/LG.png",
  "/NR.png",
  "/OSR.png",
  "/PD.png",
  "/PFC.png",
  "/PLC.png",
  "/RC.png",
  "/STS.png",
  "/SW.png",
  "/UC.png",
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 py-24 bg-black">
      <div className="max-w-[1600px] mx-auto px-8">

        <h2 className="text-white text-5xl font-bold text-center mb-16">
          Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="
                w-full
                h-72
                object-cover
                hover:scale-110
                transition
                duration-500
                "
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}