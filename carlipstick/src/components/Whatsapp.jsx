import { FaWhatsapp } from "react-icons/fa";

export default function Whatsapp() {
  return (
    <a
      href="https://wa.me/918218107458?text=Hi,%20I%20am%20interested%20in%20CARLIPSTICK%20products."
      target="_blank"
      rel="noopener noreferrer"
      className="
      fixed
      bottom-6
      right-6
      z-50
      w-16
      h-16
      bg-green-500
      hover:bg-green-600
      rounded-full
      flex
      items-center
      justify-center
      shadow-[0_0_25px_rgba(34,197,94,0.5)]
      transition-all
      duration-300
      hover:scale-110
      "
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-white text-4xl" />
    </a>
  );
}