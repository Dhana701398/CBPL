import { memo } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaBriefcase } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Floatingicons = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed right-2 sm:right-4 md:right-5 bottom-4 sm:bottom-6 md:bottom-10 flex flex-col gap-2 sm:gap-3 md:gap-4 z-[9999]">

      {/* JOBS */}
      <button
        onClick={() => navigate("/jobs")}
        className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center bg-purple-600 text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition"
      >
        <FaBriefcase className="text-sm sm:text-lg md:text-xl" />
      </button>

      {/* CALL */}
      <a
        href="tel:+919876543210"
        className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center bg-blue-700 text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition"
      >
        <FaPhoneAlt className="text-sm sm:text-lg md:text-xl" />
      </a>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Care4Labor%20India"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center bg-green-500 text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition"
      >
        <FaWhatsapp className="text-sm sm:text-lg md:text-xl" />
      </a>

    </div>
  );
};

export default memo(Floatingicons);