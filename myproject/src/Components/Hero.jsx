import { memo, useState, useEffect } from "react";
import { FaPhoneAlt, FaWhatsapp, FaBriefcase } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const images = [
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600",
    "https://images.pexels.com/photos/6129688/pexels-photo-6129688.jpeg?auto=compress&cs=tinysrgb&w=1600",
    "https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=1600",
    "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[660px] w-full overflow-hidden flex flex-col justify-center items-center text-white text-center px-6 " id="home">

     
      <img
        src={images[currentIndex]}
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="absolute inset-0 bg-black/70"></div>

     
      <div className="relative z-10 max-w-4xl">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Empowering Indian Youth
          <br />
          <span className="text-blue-400">
            Globally Since 2018
          </span>
        </h1>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
        <button
  onClick={() => navigate("/jobs")}
  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold transition"
>
  VIEW INTERNATIONAL JOBS
</button>
          <button className="bg-gray-700 hover:bg-gray-800 px-6 py-3 rounded-md font-semibold transition">
            GLOBAL EMPLOYERS
          </button>
        </div>
      </div>

    
      {/* <div className="relative z-10 mt-16 w-full max-w-4xl px-6">
        <div className="flex justify-between text-center">

          <div>
            <h3 className="text-3xl font-bold">2,500+</h3>
            <p className="text-lg mt-1 font-serif">Candidates Placed</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">200+</h3>
            <p className="text-lg mt-1 font-serif">Global Employers</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">100%</h3>
            <p className="text-lg mt-1 font-serif">Visa Success Rate</p>
          </div>

        </div>
      </div> */}

      


    </div>
  );
};

export default memo(Hero);