import React, { useState } from 'react'
import d31 from "../assets/d31.png"
import d32 from "../assets/d32.png"
import d33 from "../assets/d33.png"
import d34 from "../assets/d34.png"





//  Import Training Center Images
import d51 from "../assets/d51.jpg"
import d52 from "../assets/d52.jpg"
import d53 from "../assets/d53.jpg"
import d54 from "../assets/d54.jpg"
import d55 from "../assets/d55.jpg"
import d56 from "../assets/d56.jpg"
import d57 from "../assets/d57.jpg"
import d58 from "../assets/d58.jpg"

import d61 from "../assets/d61.jpeg"
import d62 from "../assets/d62.jpeg"
import d63 from "../assets/d63.jpeg"
import d64 from "../assets/d64.jpeg"

import d70 from "../assets/d70.jpeg"
import d71 from "../assets/d71.jpeg"
import d73 from "../assets/d73.jpeg"

import d41 from "../assets/d41.jpg"
import d42 from "../assets/d42.jpg"
import d43 from "../assets/d43.jpg"
import d44 from "../assets/d44.jpg"

import d8 from "../assets/d8.png"
import d81 from "../assets/d81.jpg"
import d83 from "../assets/d83.jpg"
import d84 from "../assets/d84.jpg"


import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import { FaMapMarkerAlt } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Jobs = () => {
 const navigate = useNavigate();
  const [activeCountry, setActiveCountry] = useState("italy")
  const [active, setactive] = useState("NODIA")

 

  const successVideos = {
    italy: [
      "https://www.youtube.com/embed/r4ytcD6drVQ",
      "https://www.youtube.com/embed/yNXyGHmAjXc"
    ],
    germany: [
      "https://www.youtube.com/embed/1Q5rxGS8raw",
      "https://www.youtube.com/embed/dN8iaIYJd5k"
    ],
    australia: [
      "https://www.youtube.com/embed/yDjKhGrJoBU",
      "https://www.youtube.com/embed/f80ywQXqLHA"
    ],
    romania: [
      "https://www.youtube.com/embed/MAaUuAZBL9o",
      "https://www.youtube.com/embed/cSAon6X746I"
    ],
    unitedkingdom: [
      "https://www.youtube.com/embed/0Ban_VAq6sY",
      "https://www.youtube.com/embed/gWydrScgqxQ"
    ],
    unitedstates: [
      "https://www.youtube.com/embed/VBk-YtGuedE",
      "https://www.youtube.com/embed/dnI7e_XCxz4"
    ]
  }



  const photos = {
    NODIA: [d51, d52, d53, d54, d55, d56, d57, d58],
    CHANDIGARH: [d61, d62, d63, d64],
    BANGLORE: [d70, d71, d73],
    PUNE: [d41, d42, d43, d44]
  }

  return (
    <div id="jobs">

    {/* //section 01 */}
    <section className="bg-gray-100 py-10 sm:py-16 px-4 sm:px-6">

<h2 className="text-2xl sm:text-4xl font-serif text-center mb-8 sm:mb-14">
  Explore Global Jobs
</h2>

<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">

{[
  { img: d34, title: "Heavy Truck Driver (International Logistics)", openings: "2 Openings", path: "/truckdetails" },
  { img: d32, title: "Excavator Operator (Trenching, Grading, And Foundation)", openings: "3 Openings", path: "/excavator" },
  { img: "https://magicbillion.in/wp-content/uploads/2025/10/Excavator-operator-2-scaled.jpg", title: "Excavator Operator (Hydraulic Excavators)", openings: "2 Openings", path: "/excavator2" },
  { img: d31, title: "Construction Foreman", openings: "3 Openings", path: "/foreman" },
  { img: d33, title: "Welder (Technical Specialist)", openings: "5 Openings", path: "/welder" }
].map((job, index) => (

<div
key={index}
className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
>

{/* Image */}
<div className="relative overflow-hidden">

<img
src={job.img}
alt=""
className="w-full h-48 sm:h-64 object-cover hover:scale-110 transition duration-500"
/>

{/* Opening badge */}
<div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-blue-600 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-lg">
{job.openings}
</div>

</div>

{/* Content */}
<div className="p-4 sm:p-6 flex flex-col">

<p className="text-lg sm:text-xl font-serif text-red-700 leading-snug">
{job.title}
</p>

<p className="text-gray-600 mt-2 text-sm sm:text-lg flex items-center gap-2 justify-center flex-wrap">
  <FaMapMarkerAlt className="text-blue-600" />
  Italy 
  <span className="mx-1">|</span>
  <FaGraduationCap className="text-blue-600" />
  Diploma / 10+2
</p>

<div className="mt-auto pt-4 sm:pt-5">

<button
  onClick={() => navigate(job.path)}
  className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition text-sm sm:text-base"
>
  Apply Now
</button>

</div>

</div>

</div>

))}

</div>

</section>

   {/* //section 02 */}
     <div className="mt-8 sm:mt-12 md:mt-16 px-3 sm:px-5 md:px-6">

  <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-center mt-8 sm:mt-12 md:mt-16 leading-snug">
    Success Stories <span className="text-blue-800">From People Like You</span>
  </h2>

  <div className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6 mt-6 sm:mt-8 md:mt-10">
    {Object.keys(successVideos).map((country) => (
      <button
        key={country}
        onClick={() => setActiveCountry(country)}
        className={`px-3 sm:px-5 md:px-6 py-1.5 sm:py-2 border rounded-md transition text-xs sm:text-sm md:text-base
          ${activeCountry === country
            ? "bg-blue-700 text-white"
            : "bg-white text-blue-700 border-blue-700 hover:bg-blue-100"
          }`}
      >
        {country.toUpperCase()}
      </button>
    ))}
  </div>

  <div className="flex justify-center gap-4 sm:gap-6 md:gap-10 mt-6 sm:mt-10 md:mt-12 flex-wrap">

    {successVideos[activeCountry].map((video, index) => (
      <div
        key={index}
        className="w-full sm:w-[48%] md:w-[400px] bg-gray-200 rounded-xl"
      >
        <iframe
          className="w-full h-[180px] sm:h-[220px] md:h-[270px] bg-white/50 rounded-md"
          src={video}
          title="YouTube video"
          allowFullScreen
        ></iframe>
      </div>
    ))}

  </div>

</div>

   {/* //section 03 */}
 <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8">

<h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-center mb-6 sm:mb-8 md:mb-10">
Care4LaborIndia Training Centers
</h2>

{/* Buttons */}
<div className="flex justify-center gap-2 sm:gap-3 md:gap-4 flex-wrap mb-6 sm:mb-8">

{Object.keys(photos).map((country) => (

<button
key={country}
onClick={() => setactive(country)}
className={`px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 border rounded-lg transition duration-300 text-xs sm:text-sm md:text-base
${active === country
? "bg-blue-400 text-white"
: "bg-white text-blue-400 border-blue-500 hover:bg-blue-200"}
`}
>
{country.toUpperCase()}
</button>

))}

</div>

{/* Images */}
<div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">

{photos[active].map((photo, index) => (

<div
key={index}
className="bg-white p-2 sm:p-2.5 md:p-3 rounded-xl sm:rounded-2xl shadow-md border border-gray-200 
hover:shadow-xl hover:-translate-y-1 transition duration-300"
>

<img
className="w-full h-[110px] sm:h-[140px] md:h-[160px] object-cover rounded-lg sm:rounded-xl 
transform hover:scale-105 transition duration-500"
src={photo}
alt="training center"
/>

</div>

))}

</div>

</section>

  {/* //section 04 */}
<div className="mt-10 sm:mt-14 md:mt-16 px-4 sm:px-6 pb-12">

  <h2 className="text-center text-xl sm:text-3xl md:text-4xl font-serif pb-10 sm:pb-14 md:pb-16 leading-snug">
    Taking Indian talent across the globe
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 items-center max-w-7xl mx-auto gap-8 sm:gap-10">

    {/* Column 1 */}
    <div className="flex justify-center">
      <div className="w-[220px] sm:w-[260px] md:w-[300px] h-[280px] sm:h-[320px] md:h-[370px] p-2 sm:p-3 bg-white shadow-xl rounded-xl rotate-[-3deg]">
        <img
          src={d8}
          alt="image8"
          className="w-full h-full object-cover rounded-md"
        />
      </div>
    </div>

    {/* Column 2 */}
    <div className="flex flex-col items-center gap-6 sm:gap-8 text-center">

      <div className="w-[220px] sm:w-[260px] md:w-[300px] h-[280px] sm:h-[320px] md:h-[370px] p-2 sm:p-3 bg-gray-100 border-4 border-gray-300 rounded-xl shadow-lg">
        <img
          src={d81}
          alt="image81"
          className="w-full h-full object-cover rounded-md"
        />
      </div>

      <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed px-4 sm:px-6 font-serif">
        Care4LaborIndia connects skilled Indian professionals with global
        opportunities, helping talent grow across international markets.
      </p>

      <div className="w-[220px] sm:w-[260px] md:w-[300px] h-[280px] sm:h-[320px] md:h-[370px] p-2 sm:p-3 bg-white shadow-xl rounded-xl rotate-[3deg]">
        <img
          src={d83}
          alt="image83"
          className="w-full h-full object-cover rounded-md"
        />
      </div>

    </div>

    {/* Column 3 */}
    <div className="flex justify-center">
      <div className="w-[220px] sm:w-[260px] md:w-[300px] h-[280px] sm:h-[320px] md:h-[370px] p-2 sm:p-3 bg-gray-50 border border-gray-200 shadow-xl rounded-xl">
        <img
          src={d84}
          alt="image84"
          className="w-full h-full object-cover rounded-md"
        />
      </div>
    </div>

  </div>

</div>

  {/* //section 05 */}
<div className="bg-gray-100 py-10 sm:py-16 md:py-20 px-4 sm:px-6">

<h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-center mb-8 sm:mb-12 md:mb-14">
Trusted By Leaders And <span className="text-blue-700">Global Employers</span>
</h2>

<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">

{/* Image Card */}
<div className="relative rounded-xl overflow-hidden shadow-lg">

<img
src="https://magicbillion.in/wp-content/uploads/2025/03/DSC09694-1.jpg"
alt="Offer Letter Distribution"
className="w-full h-[220px] sm:h-[300px] md:h-[380px] object-cover"
/>

<p className="absolute bottom-0 left-0 right-0 text-white text-xs sm:text-sm bg-black/50 p-2 sm:p-3">
The German Ambassador to India, Dr. Philipp Ackermann, distributed
100+ offer letters to our candidates at a recent event.
</p>

</div>

{/* Content */}
<div className="bg-white p-5 sm:p-8 md:p-10 rounded-xl shadow-lg border-l-4 sm:border-l-6 md:border-l-8 border-blue-600">

<h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-5">
Why Global Employers And State Leaders Trust Us?
</h3>

<p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5 sm:mb-6 font-serif">
Care4LaborIndia is backed by formal agreements with the Governments
of India, Telangana, and Haryana, ensuring transparent and legitimate
overseas placements. We’ve earned endorsements from foreign governments,
including the German Ambassador, who personally handed offer letters
to selected candidates. Our strong government ties, proven track
record, and end-to-end support make us a trusted partner for global
employers and public institutions.
</p>

<button className="bg-blue-700 text-white px-4 sm:px-6 py-2 rounded-md hover:bg-blue-800 transition text-sm sm:text-base">
Learn More
</button>

</div>

</div>

</div>


{/* //reco// 6*/}
<div className="bg-gray-50 py-10 sm:py-16 md:py-20 px-4 sm:px-6">

<h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-center text-blue-700 mb-8 sm:mb-12 md:mb-14">
Recognitions
</h2>

<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">

{/* Card 1 */}
<div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">

<img
src="https://magicbillion.in/wp-content/uploads/2024/03/Untitled-design-7-1.jpg"
alt="MSME Recognition"
className="w-full h-[180px] sm:h-[220px] md:h-[260px] object-cover"
/>

<div className="p-5 sm:p-6 md:p-8">

<h3 className="text-lg sm:text-xl md:text-2xl font-semibold font-serif mb-3 sm:mb-4 text-gray-800">
Recognition From Ministry Of Micro, Small And Medium Enterprises (MSME)
</h3>

<p className="text-sm sm:text-base text-gray-600 leading-relaxed">
Care4LaborIndia is officially registered with the Ministry of Micro,
Small and Medium Enterprises (MSME), Government of India. This
recognition reflects our operational compliance, robust processes,
and commitment to building a trusted ecosystem for international
talent mobility.
</p>

</div>

</div>

{/* Card 2 */}
<div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">

<img
src="https://magicbillion.in/wp-content/uploads/2024/03/Untitled-design-8-1.jpg"
alt="Recruitment Licence"
className="w-full h-[180px] sm:h-[220px] md:h-[260px] object-cover"
/>

<div className="p-5 sm:p-6 md:p-8">

<h3 className="text-lg sm:text-xl md:text-2xl font-semibold font-serif mb-3 sm:mb-4 text-gray-800">
International Recruitment Licence Awarded To Care4LaborIndia
</h3>

<p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4">
Care4LaborIndia (a unit of TGM Services Pvt. Ltd.) is proudly licensed
by the Ministry of External Affairs, Government of India to recruit
Indian talent for overseas opportunities.
</p>

<p className="text-sm sm:text-base text-gray-600 leading-relaxed">
Our recruitment license underscores our commitment to transparency,
compliance, and delivering opportunities that truly change lives.
</p>

</div>

</div>

</div>

</div>
 
 {/* section 07 */}
<div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 lg:gap-28 py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10">

  {/* Images */}
  <div className="relative">

    <img
      src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Group-20-1.png?lossy=1&strip=1&webp=1"
      alt=""
      className="bg-gray-300 p-1 rounded-lg h-[220px] sm:h-[280px] md:h-[340px] object-cover"
    />

    <img
      src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Group-20-2.png?lossy=1&strip=1&webp=1"
      alt=""
      className="absolute top-[110px] sm:top-[140px] md:top-[170px] left-[80px] sm:left-[110px] md:left-[150px] h-[150px] sm:h-[190px] md:h-[240px] bg-gray-300 p-1 rounded-lg shadow-lg object-cover"
    />

  </div>

  {/* Content */}
  <div className="text-center md:text-left max-w-xl">

    <h2 className="text-xl sm:text-2xl md:text-3xl font-serif mb-3 sm:mb-4">
      Why Care4LaborIndia?
    </h2>

    <p className="text-sm sm:text-base md:text-lg font-serif font-light leading-relaxed mb-5 sm:mb-6">
      Because we bring the magic of a billion Indians to the world. <br />
      As an international talent mobility company, we connect global <br />
      employers with skilled Indian youth—backed by government partner-  <br />ships
      and trusted worldwide for our end-to-end support across roles, <br />
      industries, and borders.
    </p>

    <button
      onClick={() => {
        navigate("/about");
        window.scrollTo(0, 0);
      }}
      className="bg-blue-700 text-white px-4 sm:px-5 py-2 rounded text-sm sm:text-base"
    >
      LEARN MORE ABOUT US
    </button>

  </div>

</div>


{/* //process  08*/}
<div className="py-10 sm:py-16 md:py-20 bg-gray-50 px-4 sm:px-6">

<h2 className="text-xl sm:text-3xl md:text-4xl text-center font-serif mb-8 sm:mb-12 md:mb-14">
Our Process
</h2>

<div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">

{/* Step 1 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-md text-center 
hover:shadow-2xl hover:-translate-y-2 hover:bg-blue-50 
transition-all duration-300 border border-transparent hover:border-blue-200">

<div className="text-blue-700 text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">01</div>

<h3 className="font-semibold text-base sm:text-lg mb-2">Application</h3>

<p className="text-gray-600 text-xs sm:text-sm">
Submit your application and required documents to start the process.
</p>

</div>

{/* Step 2 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-md text-center 
hover:shadow-2xl hover:-translate-y-2 hover:bg-blue-50 
transition-all duration-300 border border-transparent hover:border-blue-200">

<div className="text-blue-700 text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">02</div>

<h3 className="font-semibold text-base sm:text-lg mb-2">Screening</h3>

<p className="text-gray-600 text-xs sm:text-sm">
Candidates are screened and shortlisted based on employer requirements.
</p>

</div>

{/* Step 3 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-md text-center 
hover:shadow-2xl hover:-translate-y-2 hover:bg-blue-50 
transition-all duration-300 border border-transparent hover:border-blue-200">

<div className="text-blue-700 text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">03</div>

<h3 className="font-semibold text-base sm:text-lg mb-2">Training</h3>

<p className="text-gray-600 text-xs sm:text-sm">
Selected candidates receive training and preparation for global jobs.
</p>

</div>

{/* Step 4 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-md text-center 
hover:shadow-2xl hover:-translate-y-2 hover:bg-blue-50 
transition-all duration-300 border border-transparent hover:border-blue-200">

<div className="text-blue-700 text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">04</div>

<h3 className="font-semibold text-base sm:text-lg mb-2">Placement</h3>

<p className="text-gray-600 text-xs sm:text-sm">
Candidates get placed with trusted international employers.
</p>

</div>

</div>

</div>

{/* //global employee  09*/}
<div
  className="bg-cover bg-center mb-10 py-10 sm:py-12 px-4 sm:px-6"
  style={{
    backgroundImage:
      "url('https://magicbillion.in/wp-content/uploads/2024/03/testi-bg-1-1024x626.jpg')",
  }}
>
  <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-semibold text-center leading-snug">
    What <span className="text-blue-600"> Global Employers</span> <br />
    Say About Us
  </h2>

  {/* ✅ FIX HERE */}
  <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 md:gap-10 py-8 max-w-7xl mx-auto">

    {/* Card 1 */}
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg 
    w-full sm:w-[45%] lg:w-[30%] flex flex-col">
      
      <div className="bg-white p-4 sm:p-5 rounded-lg flex-1">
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
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg 
    w-full sm:w-[45%] lg:w-[30%] flex flex-col">
      
      <div className="bg-white p-4 sm:p-6 rounded-lg flex-1">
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
    <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg 
    w-full sm:w-[45%] lg:w-[30%] flex flex-col">
      
      <div className="bg-white p-4 sm:p-5 rounded-lg flex-1">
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

  <div className="flex justify-center">
    <button className="text-sm sm:text-base bg-blue-700 text-white px-4 sm:px-5 py-2 sm:py-3 rounded-sm hover:bg-blue-800 transition">
      LEARN MORE
    </button>
  </div>
</div>

 {/* //onclick  10*/}
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-20 bg-white mb-10 px-4 sm:px-6 md:px-10">

  <img
    src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/IMG_2793-1024x761.jpg?lossy=1&strip=1&webp=1"
    alt=""
    className="w-full md:w-[400px] lg:w-[500px] rounded-sm bg-gray-200 p-1"
  />

  <div className="text-center md:text-left">

    <img
      src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/full_logo-768x102-1.png?lossy=1&strip=1&webp=1"
      alt=""
      className="w-32 sm:w-40 md:w-44 pb-4 mt-6 md:mt-16 mx-auto md:mx-0"
    />

    <p className="text-xl sm:text-2xl font-serif font-semibold py-2 leading-relaxed">
      We’re in Germany too
    </p>

    <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed pb-5">
      IndiaWorks GmbH, our Germany entity, helps take care of everything on <br />
      the ground—from finding the right jobs to supporting candidates after <br />
      they arrive. Backed by Magic Billion, we make global hiring seamless for <br />
      candidates and employers.
    </p>

    <button className="text-sm sm:text-base text-white px-4 py-2 sm:py-3 bg-blue-800 rounded-sm hover:bg-white hover:text-blue-500 hover:border">
      VISIT INDIANWORKS
    </button>

  </div>

</div>

{/* //light  11*/}
   <div className="px-4 sm:px-8 md:px-16 py-10 sm:py-12">

  <p className="text-xl sm:text-3xl md:text-4xl font-serif font-semibold text-center mb-8 sm:mb-10">
    <span className="text-blue-400">Latest</span> Insights
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16">

    {/* LEFT SIDE */}
    <div>
      <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-semibold mb-4 sm:mb-6">
        News Articles
      </h2>

      <div className="flex flex-col gap-4 sm:gap-6">

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 md:p-10 rounded-lg shadow hover:shadow-lg">
          <img
            src="https://magicbillion.in/wp-content/uploads/2025/11/1763374733145.jpg"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              Care4LaborIndia Partners With The Naveen Jindal <br /> Foundation
            </span>
            <br />
            We've seen one truth hold steady through years of work in skill <br />
            development with governments...
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 md:p-10 bg-white rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://magicbillion.in/wp-content/uploads/2025/11/in-the-news-5-1.jpg"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              German Delegation Explores India's Healthcare <br /> Strengths With Care4LaborIndia....
            </span>
            <br />
            A delegation of German employers visited Kailash <br /> Healthcare Ltd.,
            Noida where they joined Care4LaborIndia...
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 md:p-10 bg-white rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://magicbillion.in/wp-content/uploads/2025/11/1-1.jpg"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              Strengthening Indo-German Collaboration In Skills & <br />Talent Mobility
            </span>
            <br />
            We recently welcomed a delegation of leading German employers <br /> to
            Care4LaborIndia training centre..
          </p>
        </div>

      </div>
    </div>

    {/* RIGHT SIDE */}
    <div>
      <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-semibold mb-4 sm:mb-6">
        Blogs
      </h2>

      <div className="flex flex-col gap-4 sm:gap-6">

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2026/02/12.png"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              Ausbildung After 12th: A Structured Career Path <br />In Germany For Indian Students
            </span>
            <br />
            <span className="text-xs sm:text-sm text-gray-500">February 25, 2026</span>
            <br />
            After completing 12th, students can explore different professional <br />
            pathways based on their interests...
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 md:p-8 bg-white rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://magicbillion.in/wp-content/uploads/2026/02/Untitled-design-1.png"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              High-Paying Career Options After 12th : How To Build A <br /> Career That Grows With You
            </span>
            <br />
            <span className="text-xs sm:text-sm text-gray-500">February 25, 2026</span>
            <br />
            Choosing a career after 12th can feel confusing with pressure...
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 md:p-7 bg-white rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/12/Jogi-Testimonial-4.jpg"
            className="w-full sm:w-28 h-40 sm:h-20 object-cover rounded-md"
          />
          <p className="text-sm sm:text-[15px] font-serif leading-relaxed">
            <span className="font-semibold">
              From Kerala To Belgium :How Sibin Turned Skill And <br />Opportunity Into A Global Career
            </span>
            <br />
            <span className="text-xs sm:text-sm text-gray-500">December 30, 2025</span>
            <br />
            When Sibin boarded his flight to Belgium he wasn't just travelling...
          </p>
        </div>

      </div>
    </div>

  </div>

</div>

{/* 
 //information 12 */}
<section className="bg-gray-100 py-10 sm:py-16 md:py-20 px-4 sm:px-6">

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">

    {/* LEFT SIDE */}
    <div>
      <h2 className="text-xl sm:text-3xl md:text-4xl font-serif mb-4 sm:mb-6">
        <span className="text-blue-500">Information</span> For Candidates
      </h2>

      <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
        To ensure quick resolution of your queries and complaints, 
        please use the official contact details provided here.
      </p>

      <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
        We strongly advise all candidates to communicate only through 
        these official channels to avoid any confusion or fraud.
      </p>
    </div>

    {/* RIGHT SIDE */}
    <div className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg">

      {/* Phone */}
      <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <FaPhoneAlt className="text-blue-600 text-lg sm:text-xl" />
        <div>
          <p className="font-semibold text-sm sm:text-base">Phone (Call & WhatsApp)</p>
          <p className="text-gray-700 text-sm sm:text-base">+91 9652820151</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <MdEmail className="text-blue-600 text-lg sm:text-xl" />
        <div>
          <p className="font-semibold text-sm sm:text-base">Email</p>
          <p className="text-gray-700 text-sm sm:text-base">support@care4laborindia.in</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t my-4 sm:my-6"></div>

      {/* Warning */}
      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
        <span className="text-red-500 font-semibold">⚠️ Important:</span>  
        Care4LaborIndia (Unit of TGM Services Pvt. Ltd.) is not responsible 
        for any commitments made outside official channels.
      </p>

    </div>

  </div>

</section>

    </div>
  )
}

export default Jobs