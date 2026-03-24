import { memo } from 'react';

const Kurukshetracenter = () => {
       const photos = [
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/11/DSC00112-scaled.jpg?lossy=1&strip=1&webp=1",
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/11/New-batch-Kurukshetra-scaled.jpg?lossy=1&strip=1&webp=1",
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/11/DSC09842-scaled.jpg?lossy=1&strip=1&webp=1",
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/11/DSC00105-scaled.jpg?lossy=1&strip=1&webp=1",
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-17-at-7.00.10-PM.jpeg?lossy=1&strip=1&webp=1",
    "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/10/IMG_6662.jpg?lossy=1&strip=1&webp=1"
  ];

  return (
    <div>
     <div>
      <section className="w-full">

  <div className="relative w-full h-[200px] sm:h-[280px] md:h-[380px] overflow-hidden">
    <img
      src="https://magicbillion.in/wp-content/uploads/2025/11/DSC00112-scaled.jpg"
      alt=""
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="bg-[#3f7b8d] text-white text-center 
  py-2 sm:py-3 px-3 sm:px-4 
  text-xs sm:text-sm md:text-lg font-medium leading-relaxed">
    
    Kurukshetra International Skill Center (KISC), Jindal City sector 29, Kurukshetra, Haryana, 136118
    
  </div>

</section>
      {/* section 02 */}
     

  <div className="bg-gray-100 py-10 sm:py-12 md:py-16">

  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-6 sm:mb-10 md:mb-12 px-4 leading-snug">
    Bangalore Training Center
  </h1>

  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold max-w-5xl mx-auto px-4 sm:px-6 mb-6 sm:mb-8">
    Images
  </h2>

  <div className="max-w-5xl mx-auto px-4 sm:px-6">

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">

      {photos.slice(0,6).map((img, index) => (

        <div
          key={index}
          className="bg-white p-2 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
        >

          <div className="w-full h-[180px] sm:h-[200px] md:h-[220px] overflow-hidden rounded-xl">

            <img
              src={img}
              alt="training"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      ))}

    </div>

  </div>

</div>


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

  {/* FIXED CONTAINER */}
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
    </div>
  );
};

export default memo(Kurukshetracenter);