export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-24 bg-zinc-950"
    >
      <div className="max-w-[1600px] mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-10">

          <div>

            <h2 className="text-white text-5xl font-bold">
              Get In Touch
            </h2>

            <div className="text-gray-300 mt-8 space-y-4">

              <p>📞 +91 8218107458</p>

              <p>
                ✉ rudrapur.punjabmotors@gmail.com
              </p>

              <p>
                Punjab Motors,
                Opp. State Bank of India,
                Near Janta Inter College,
                Rudrapur,
                Uttarakhand 263153
              </p>

            </div>

          </div>

          <iframe
            title="Punjab Motors"
            src="https://maps.google.com/maps?q=Punjab%20Motors%20Rudrapur&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
          />

        </div>

      </div>
    </section>
  );
}