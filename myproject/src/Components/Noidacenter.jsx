import { memo } from 'react';
import d51 from "../assets/d51.jpg";
import d52 from "../assets/d52.jpg";
import d53 from "../assets/d53.jpg";
import d54 from "../assets/d54.jpg";
import d55 from "../assets/d55.jpg";
import d56 from "../assets/d56.jpg";
import d57 from "../assets/d57.jpg";
import d58 from "../assets/d58.jpg";

const Noidacenter = () => {

  const photos = [d51, d52, d53, d54, d55, d56, d57, d58];

  return (
    <div id="noida">

      {/* Hero Image */}
      <section className="w-full">

  <div className="relative w-full h-[200px] sm:h-[280px] md:h-[380px] overflow-hidden">
    <img
      src="https://magicbillion.in/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-02-at-2.52.44-PM-scaled.jpeg"
      alt="Training Center"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Address */}
  <div className="bg-[#3f7b8d] text-white text-center 
  py-2 sm:py-3 px-3 sm:px-6 
  text-xs sm:text-sm md:text-lg font-medium leading-relaxed">
    
    Ground Floor, D-5, Logix Infotech Park, Sector 59, Noida, Uttar Pradesh, India 201301
    
  </div>

</section>

      {/* Gallery */}
     <section className="py-16">

  <h2 className="text-4xl font-serif text-center mb-12">
    Noida Training Center
  </h2>

  <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">

    {photos.map((photo, index) => (

      <div
        key={index}
        className="bg-white rounded-2xl shadow-md overflow-hidden 
        hover:shadow-xl hover:-translate-y-1 transition duration-300"
      >

        {/* Fixed Image Box */}
      <div className="w-full h-[220px] overflow-hidden rounded-xl">

            <img
              src={photo}
              alt="training"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />

          </div>

      </div>

    ))}

  </div>

</section>

{/* section 03 */}
<div
  className="bg-cover bg-center mb-10 py-10 sm:py-12 px-4 sm:px-6"
  style={{
    backgroundImage:
      "url('https://magicbillion.in/wp-content/uploads/2024/03/testi-bg-1-1024x626.jpg')",
  }}
>
  <h2 className="text-xl sm:text-2xl md:text-4xl font-serif font-semibold text-center leading-snug">
    What <span className="text-blue-600"> Global Employers</span> <br />
    Say About Us
  </h2>

  {/* FIXED FLEX */}
  <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 py-8 max-w-7xl mx-auto">

    {/* Card 1 */}
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[45%] lg:w-[30%]">
      <div className="bg-white p-4 sm:p-5 rounded-lg">
        <p className="text-sm sm:text-base md:text-lg font-serif leading-relaxed">
          "Care4LaborIndia have consistently provided us with highly skilled and
          dedicated candidates from India, helping us build a strong diverse team.
          Their professionalism and dedication make them a trusted partner in
          building our team."
        </p>
      </div>

      <div className="flex gap-3 mt-6 sm:mt-8 items-center">
        <img
          src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.06-AM.jpeg"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
        />

        <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
          Konstantin <br />
          <span className="text-xs sm:text-sm font-light">
            Owner of Emil Steidle
          </span>
        </p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[45%] lg:w-[30%]">
      <div className="bg-white p-4 sm:p-6 rounded-lg">
        <p className="text-sm sm:text-base md:text-lg font-serif leading-relaxed">
          "Care4LaborIndia flexible approach while sourcing candidates has been
          top-notch, and their ongoing support throughout the process makes them a
          trusted ally in our hiring efforts."
        </p>
      </div>

      <div className="flex gap-3 mt-6 sm:mt-8 items-center">
        <img
          src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.05-AM.jpeg"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
        />

        <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
          Paul <br />
          <span className="text-xs sm:text-sm font-light">
            Co-Founder of Timeless Group
          </span>
        </p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[45%] lg:w-[30%]">
      <div className="bg-white p-4 sm:p-5 rounded-lg">
        <p className="text-sm sm:text-base md:text-lg font-serif leading-relaxed">
          " I would like to thank the Care4LaborIndia Team for  
          their tremendous effort in understanding our 
          unique requirements and providing us with the  
          appropriate Indian employees,matching both our 
          quality and quantity needs. "
        </p>
      </div>

      <div className="flex gap-3 mt-6 sm:mt-8 items-center">
        <img
          src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/03/review1.jpg?lossy=1&strip=1&webp=1"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
        />

        <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
          Emil M. <br />
          <span className="text-xs sm:text-sm font-light">
            Deputy General Manager at a Romanian <br />
            Machinery Company
          </span>
        </p>
      </div>
    </div>

  </div>

  {/* BUTTON FIX */}
  <div className="flex justify-center">
    <button className="text-sm sm:text-base bg-blue-700 text-white px-4 sm:px-5 py-2 sm:py-3 rounded-sm hover:bg-blue-800 transition">
      LEARN MORE
    </button>
  </div>

</div>
    </div>
  );
};

export default memo(Noidacenter);