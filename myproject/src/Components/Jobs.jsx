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

import process1 from "../assets/process1.png"
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaFacebook, FaInstagram, FaYoutube, FaGlobe } from "react-icons/fa";

const Jobs = () => {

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
    <div>

    

      <div className="bg-gray-100 py-12">

        <h2 className="text-3xl font-semibold font-serif text-center mb-10">
          Explore Global Jobs
        </h2>

        <div className="flex justify-center gap-8 flex-wrap">

          {[ 
            { img: d34, title: "Heavy Truck Driver (International Logistics)", openings: "2 Openings" },
            { img: d32, title: "Excavator Operator (Trenching, Grading, And Foundation)", openings: "3 Openings" },
            { img: "https://magicbillion.in/wp-content/uploads/2025/10/Excavator-operator-2-scaled.jpg", title: "Excavator Operator (Hydraulic Excavators)", openings: "2 Openings" },
            { img: d31, title: "Construction Foreman", openings: "3 Openings" },
            { img: d33, title: "Welder (Technical Specialist)", openings: "5 Openings" }
          ].map((job, index) => (

            <div
              key={index}
              className="w-[360px] h-[420px] bg-white shadow-lg rounded-xl p-5 flex flex-col justify-between text-center"
            >
              <div>
                <img
                  src={job.img}
                  alt=""
                  className="w-full h-56 object-cover rounded-md"
                />

                <p className="text-[20px] mt-3 font-serif text-red-700">
                  {job.title}
                </p>

                <p className="mt-2 text-lg font-light font-serif">
                  Italy | Diploma/10th+2 | {job.openings}
                </p>
              </div>

              <button className="bg-blue-700 px-6 py-2 text-white rounded-md">
                APPLY
              </button>
            </div>

          ))}

        </div>

      </div>



      <div className="mt-16">

        <h2 className="text-4xl font-serif text-center mt-16">
          Success Stories <span className="text-blue-800">From People Like You</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {Object.keys(successVideos).map((country) => (
            <button
              key={country}
              onClick={() => setActiveCountry(country)}
              className={`px-6 py-2 border rounded-md transition
                ${activeCountry === country
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border-blue-700 hover:bg-blue-100"
                }`}
            >
              {country.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-12 mt-12 flex-wrap">

          {successVideos[activeCountry].map((video, index) => (
            <div
              key={index}
              className="w-[400px] bg-gray-200 rounded-xl"
            >
              <iframe
                className="w-full h-[270px] bg-white/50 rounded-md"
                src={video}
                title="YouTube video"
                allowFullScreen
              ></iframe>
            </div>
          ))}

        </div>

      </div>



      <div>
        <h2 className='text-4xl font-serif text-center mt-16'>
         Care4LaborIndia Training Centers
        </h2>

        <div className='flex justify-center gap-6 mt-8 flex-wrap'>
          {Object.keys(photos).map((country) => (
            <button
              key={country}
              onClick={() => setactive(country)}
              className={`px-6 py-2 border rounded-md
                ${active === country
                  ? "bg-blue-400 text-white"
                  : "bg-white text-blue-400 border-blue-500 hover:bg-blue-200"
                }`}
            >
              {country.toUpperCase()}
            </button>
          ))}
        </div>

        <div className='flex 1   justify-center                                                                                                                                                                                                                                                                                                                                                                                                              1 gap-12 mt-10 flex-wrap'>
          {photos[active].map((photo, index) => (
            <div
              key={index}
              className='w-[480px] bg-gray-200 rounded-2xl p-3'
            >
              <img
                className='w-full h-[270px] object-cover rounded-xl'
                src={photo}
                alt='training center'
              />
            </div>
          ))}
        </div>

      </div>



    <div>
      <h2 className='text-center text-4xl font-serif pt-20  pb-16 '>Taking Indian talent across the globe</h2>
      <div className='flex gap-8 ml-10 mr-10 mb-10 '>
    <img src={d8} alt="image8" className='w-92 h-[420px] object-cover  rounded-xl' />
    <img src={d81} alt="image81" className='w-92 h-[420px] object-cover  rounded-xl' />
    <img src={d83} alt="image83" className='w-92 h-[420px] object-cover  rounded-xl' />
    <img src={d84} alt="image84" className='w-92 h-[420px] object-cover  rounded-xl' />
      </div>
    </div>


   <div className="py-10">
  <h3 className="text-4xl font-serif text-center pb-10">
    Trusted by Leaders and Global Employers
  </h3>

  <div className="flex items-center justify-center gap-8 px-6">

    <div className="relative">
      <img
        src="https://magicbillion.in/wp-content/uploads/2025/03/DSC09694-1.jpg"
        alt="image"
        className="w-[500px] h-[420px] object-cover rounded-lg"
      />

      <p className="absolute bottom-4 left-4 right-4 bg-black/60 text-white text-sm font-serif p-3 rounded-lg text-center">
        The German Ambassador to India, Dr. Philipp Ackermann, distributed
        100+ offer letters to our candidates at a recent event.
      </p>
    </div>

    
    <div className="bg-blue-500 text-white max-w-xl h-[420px] flex flex-col justify-center text-center p-6 rounded-lg">

      <p className="text-2xl font-serif font-semibold mb-4">
        Why Global Employers and State Leaders Trust Us?
      </p>

      <p className="text-lg leading-relaxed">
       Care4LobrIndia  is backed by formal agreements with the Governments of
        India, Telangana, and Haryana, ensuring transparent and legitimate
        overseas placements. We’ve earned endorsements from foreign
        governments, including the German Ambassador who personally handed
        offer letters to selected candidates. Our strong government ties,
        proven track record, and end-to-end support make us a trusted partner
        for global employers and public institutions.
      </p>

    </div>

  </div>
</div>

{/* //reco// */}
<div className='bg-gray-100/10'>

  <h2 className="text-4xl font-serif text-center mb-12 pt-7 text-blue-700">
    Recognitions
  </h2>

<div className=" flex  items-center justify-center gap-16 py-16  px-6">

  <img
    src="https://magicbillion.in/wp-content/uploads/2024/03/Untitled-design-7-1.jpg"
    alt="MSME Recognition"
    className="w-[320px] h-[400px] object-cover rounded-xl shadow-2xl"
  />

  <div className="bg-white max-w-xl p-10 rounded-xl shadow-xl">

    <h3 className="text-3xl font-serif font-semibold mb-6 text-gray-800">
      Recognition From Ministry Of Micro, Small And Medium Enterprises (MSME)
    </h3>

    <p className="text-lg font-serif leading-relaxed text-gray-600">
     Care4LaborIndia is officially registered with the Ministry of Micro, Small and
      Medium Enterprises (MSME), Government of India. This recognition reflects our
      operational compliance, robust processes, and commitment to building a trusted
      and transparent ecosystem for international talent mobility.
    </p>

  </div>

</div>


<div className="flex items-center justify-center gap-16 py-16 px-10 ">

  <div className="w-[500px]">
    <img
      src="https://magicbillion.in/wp-content/uploads/2024/03/Untitled-design-8-1.jpg"
      alt="International Recruitment Licence"
      className="w-full h-[360px] object-cover rounded-xl shadow-lg"
    />
  </div>

  
  <div className="w-[600px] bg-white p-10 rounded-xl shadow-lg">

    <h3 className="text-2xl font-semibold mb-5 leading-snug font-serif">
      International Recruitment Licence Awarded To Care4LaborIndia
    </h3>

    <p className="text-gray-700 mb-4 leading-relaxed text-[16px] font-serif">
      Care4LaborIndia (a unit of TGM Services Pvt. Ltd.) is proudly licensed by the
      Ministry of External Affairs, Government of India to recruit Indian talent
      for overseas opportunities. This recognition reflects our strong processes,
      ethical approach, and proven ability to connect Indian youth with trusted,
      legitimate global employers.
    </p>

    <p className="text-gray-700 leading-relaxed text-[16px] font-serif">
      Our recruitment license underscores our commitment to transparency,
      compliance, and delivering opportunities that truly change lives.
    </p>

  </div>

</div>

</div>


<div className="flex items-center justify-center gap-28 py-16 px-10">

  <div className="relative">
    <img
      src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Group-20-1.png?lossy=1&strip=1&webp=1"
      alt=""
      className="bg-gray-300 p-1 rounded-lg h-[340px] object-cover"
    />

    <img
      src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Group-20-2.png?lossy=1&strip=1&webp=1"
      alt=""
      className="absolute top-[170px] left-[150px] h-[240px] bg-gray-300 p-1 rounded-lg shadow-lg object-cover"
    />

  </div>

  <div>

    <h2 className="text-3xl font-serif mb-4">
      Why Care4LaborIndia?
    </h2>

    <p className="text-lg font-serif font-light leading-relaxed mb-6">
      Because we bring the magic of a billion Indians to the world. <br />
      As an international talent mobility company, we connect global <br />
      employers with skilled Indian youth—backed by government partner-  <br />ships
      and trusted worldwide for our end-to-end support across roles, <br />
      industries, and borders.
    </p>

    <button className="border-2 px-5 py-2 font-serif bg-blue-600 text-white rounded-md hover:bg-blue-700">
      LEARN MORE ABOUT US
    </button>

  </div>

</div>




<div>
  <h2 className='text-4xl  text-center pt-16 font-serif'>Our Process</h2>
 <div className="flex justify-center py-8">
 <img
  src={process1}
  alt="Care4LaborIndia Process"
  className="w-[600px] h-auto object-contain mx-auto"
/>
</div>
</div>


<div   className=" bg-cover bg-center mb-10 py-12  "
  style={{ backgroundImage:  "url('https://magicbillion.in/wp-content/uploads/2024/03/testi-bg-1-1024x626.jpg')",  }}>
  <h2 className='text-4xl font-serif  pl-10  font-semibold'>What <span className='text-blue-600'> Global Employers</span> <br />
  Say About Us</h2>
 <div className="flex justify-center gap-10 px-10 py-8 w-[1400px]  ml-16 ">

  <div className="bg-blue-100 p-8 rounded-lg  w-[520px] cursor-grab ">
    <div className="bg-white p-5 rounded-lg">
      <p className="text-lg font-serif">
        "Care4LaborIndia have consistently provided us with highly skilled and
        dedicated candidates from India, helping us build a strong diverse team.
        Their professionalism and dedication make them a trusted partner in
        building our team."
      </p>
    </div>

    <div className="flex gap-3 mt-8 items-center ">
      <img
        src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.06-AM.jpeg"
        className="w-12 h-12 rounded-full object-cover"
      />

      <p className="text-lg font-serif font-semibold">
        Konstantin <br />
        <span className="text-[16px] font-light">
          Owner of Emil Steidle
        </span>
      </p>
    </div>

  </div>

 
  <div className="bg-blue-100 p-8 rounded-lg w-[520px] cursor-grab">

    <div className="bg-white p-8 rounded-lg">
      <p className="text-lg font-serif">
        "Care4LaborIndia flexible approach while sourcing candidates has been
        top-notch, and their ongoing support throughout the process makes them a
        trusted ally in our hiring efforts."
      </p>
    </div>

    <div className="flex gap-3 mt-8 items-center">
      <img
        src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.05-AM.jpeg"
        className="w-12 h-12 rounded-full object-cover"
      />

      <p className="text-lg font-serif font-semibold">
        Paul <br />
        <span className="text-[16px] font-light">
          Co-Founder of Timeless Group
        </span>
      </p>
    </div>

  </div>

  
  <div className="bg-blue-100 p-8 rounded-lg w-[520px] cursor-grab">

    <div className="bg-white p-5 rounded-lg">
      <p className="text-lg font-serif ">
        " I would like to thank the Care4LaborIndia Team for  
        their tremendous effort in understanding our 
        unique requirements and providing us with the  
        appropriate Indian employees,matching both our 
        quality and quantity needs. "
      </p>
    </div>

    <div className="flex gap-3 mt-8 items-center">
      <img
        src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/03/review1.jpg?lossy=1&strip=1&webp=1"
        className="w-12 h-12 rounded-full object-cover"
      />

      <p className="text-lg font-serif font-semibold">
        Emil M. <br />
        <span className="text-[16px] font-light">
        Deputy General Manager at a Romanian <br />
        Machinery Company
        </span>
      </p>
    </div>

  </div>

</div>
  <button className='text-[16px]  bg-blue-700  ml-[680px] text-white px-5 py-3 rounded-sm'>LEARN MORE</button>
    </div>


    <div className='flex  ml-28 gap-20 bg-white mb-10'>
      <img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/IMG_2793-1024x761.jpg?lossy=1&strip=1&webp=1" alt="" className='w-[500px]  rounded-sm bg-gray-200  p-1'  />
      <div className=''> 
        <img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/full_logo-768x102-1.png?lossy=1&strip=1&webp=1" alt=""  className='w-44 pb-4 mt-16  '/>
        <p className='text-2xl font-serif font-semibold  py-2 leading-relaxed'> We’re in Germany too</p>
        <p className='text-lg   font-light leading-relaxed pb-5'>IndiaWorks GmbH, our Germany entity, helps take  care of everything on <br /> the ground—from finding the  right jobs to supporting candidates after <br /> they  arrive. Backed by Magic Billion, we make global hiring seamless for <br /> candidates and employers.</p>
        <button className='text-[16px] text-white  px-4 py-3  bg-blue-800  rounded-sm hover:bg-white hover:text-blue-500 hover:border'>VISIT INDIANWORKS</button>
      </div>
    </div>


    <div>
      <p className='text-4xl font-serif px-28 pt-4  '><span className='text-blue-400 '>Latest</span> Insights</p>
     
     
   <div className="  grid grid-cols-2 gap-16 px-16 py-12">

  <div>
    <h2 className="text-2xl font-serif font-semibold mb-6  pb-2">
      News Articles
    </h2>

    <div className="flex flex-col gap-6">

      <div className="flex gap-4 p-10  rounded-lg shadow hover:shadow-lg">
        <img
          src="https://magicbillion.in/wp-content/uploads/2025/11/1763374733145.jpg"
          className="w-28 h-20 object-cover rounded-md "
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold">
            Care4LaborIndia Partners With The Naveen Jindal <br /> Foundation
          </span>
          <br />
          We've seen one truth hold steady through years of work  in skill <br />
          development with governments...
        </p>
      </div>

      <div className="flex gap-4 p-10 bg-white rounded-lg shadow hover:shadow-lg transition">
        <img
          src="https://magicbillion.in/wp-content/uploads/2025/11/in-the-news-5-1.jpg"
          className="w-28 h-20 object-cover rounded-md"
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold ">
            German Delegation Explores India's  Healthcare <br /> Strengths With Care4LaborIndia....
          </span>
          <br />
          A delegation of German employers visited Kailash <br /> Healthcare Ltd.,
          Noida where they joined Care4LaborIndia...
        </p>
      </div>

      <div className="flex gap-4 p-10 bg-white rounded-lg shadow hover:shadow-lg transition">
        <img
          src="https://magicbillion.in/wp-content/uploads/2025/11/1-1.jpg"
          className="w-28 h-20 object-cover rounded-md"
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold">
            Strengthening Indo-German Collaboration In Skills &  <br />Talent  Mobility
          </span>
          <br />
          We recently welcomed a delegation of leading German  employers <br /> to
          Care4LaborIndia training centre.. 
        </p>
      </div>

    </div>
  </div>


 
  <div>
    <h2 className="text-2xl font-serif font-semibold mb-6  pb-2">
      Blogs
    </h2>

    <div className="flex flex-col gap-6">

      <div className="flex gap-4 p-3 bg-white rounded-lg shadow hover:shadow-lg transition">
        <img
          src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2026/02/12.png"
          className="w-28 h-20 object-cover rounded-md"
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold">
            Ausbildung After 12th: A Structured Career Path  <br />In Germany  For Indian Students
          </span>
          <br />
          <span className="text-sm text-gray-500">February 25, 2026</span>
          <br />
          After completing 12th, students can explore different  professional <br />
          pathways based on their interests and career goals.Germany's dual <br />
          vocational training
        </p>
      </div>

      <div className="flex gap-4 p-8 bg-white rounded-lg shadow hover:shadow-lg transition">
        <img
          src="https://magicbillion.in/wp-content/uploads/2026/02/Untitled-design-1.png"
          className="w-28 h-20 object-cover rounded-md"
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold">
            High-Paying Career Options After 12th : How To Build A <br /> Career That Grows With You
          </span>
          <br />
          <span className="text-sm text-gray-500">February 25, 2026</span>
          <br />
          Choosing a career after 12th can feel confusing with pressure from <br />
          society and family,and social media,many students start believing 
        </p>
      </div>

      <div className="flex gap-4 p-7 bg-white rounded-lg shadow hover:shadow-lg transition">
        <img
          src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/12/Jogi-Testimonial-4.jpg"
          className="w-28 h-20 object-cover rounded-md"
        />
        <p className="text-[15px] font-serif leading-relaxed">
          <span className="font-semibold">
            From Kerala To Belgium :How Sibin Turned Skill And  <br />Opportunity Into A Global Career
          </span>
          <br />
          <span className="text-sm text-gray-500">December 30, 2025</span>
          <br />
          When Sibin boarded his flight to Belgium he wasn't just travelling
          to a  <br />new country-he was steppong into a future he had
        </p>
      </div>

    </div>
  </div>

</div>
     

    </div>



  <section className="   bg-white/40 shadow-2xl  rounded-4xl m-12 10  p-8 8">

  <h2 className="text-4xl font-serif pt-5 pb-4  ">
   <span className='text-blue-400'>Information</span>  For Candidates
  </h2>

  <p className="text-lg mb-6 leading-relaxed font-serif">
    It is hereby notified that, for your convenience and to ensure timely 
    resolution of your requests, queries, and complaints, please use the 
    official contact details <br /> below:
  </p>


  <p className="flex items-center gap-2 text-lg  ">
    <FaPhoneAlt className="text-blue-600" />
    <span className="font-semibold">Phone (Call & WhatsApp):</span>
    +91 9652820151
  </p>


  <p className="flex items-center gap-2 text-lg mb-2 ">
    <MdEmail className="text-blue-600" />
    <span className="font-semibold">Email:</span>
    support@care4laborindia.in
  </p>

  <p className="text-lg mb-7">
    We strongly advise all candidates to communicate only through these 
    official channels.
  </p>

  <p className=" text-lg leading-relaxed font-serif">
   <span className='text-red-500'> ⚠️ Important:</span>   Care4LaborIndia  (Unit of TGM Services Pvt. Ltd.)<span className='text-red-500'>not responsible</span> for any verbal or written 
    commitments made by individuals claiming to represent the company <span className='text-red-500'>outside 
    of the contact details listed above.</span>
  </p>

</section>




  
     <footer className="bg-gray-900 text-gray-300 py-12 rounded-sm">
      <div className="  px-10">

        <div className="grid  grid-cols-4 gap-10">

          
          <div>
            <h2 className="text-white text-xl font-semibold mb-4">Menu</h2>
            <div className="flex flex-col gap-2">
              <a href="/" className="hover:text-white">Home</a>
              <a href="" className="hover:text-white">Jobs</a>
              <a href="" className="hover:text-white">Global Employers</a>
             <a href="" className="hover:text-white">Govt / Non-Govt Partners</a>
             <a href="" className="hover:text-white">Training Centers</a>
             <a href="" className="hover:text-white">Blogs</a>
             <a href="" className="hover:text-white">About Us</a>
          </div>
          </div>

         
          <div>
            <h2 className="text-white text-xl font-semibold mb-4">Locations</h2>

            <p className="mb-4">
              <span className="font-semibold text-white">Head Office</span><br/>
              Care4LaborIndia Pvt Ltd<br/>
              Hyderabad, Telangana, India
            </p>

            <p className="mb-4">
              <span className="font-semibold text-white">Branch Office</span><br/>
              Visakhapatnam, Andhra Pradesh
            </p>

           <p>
  <span className="font-semibold text-white">Training Centers</span><br/>
  Noida<br/>
  Chandigarh<br/>
  Bangalore<br/>
  Pune
</p>
          </div>

         
          <div>
            <h2 className="text-white text-xl font-semibold mb-4">Get In Touch</h2>

            <p className="mb-3">Program & Training Queries:</p>
          <p className="flex items-center gap-2">
             <FaPhoneAlt className="text-blue-400" />+91 9652820151</p>
            <p className="flex items-center gap-2">
             <FaPhoneAlt className="text-blue-400" />+91 9642543871</p>
            <p className="mt-2">📧 info@care4laborindia.com</p>

            <div className="mt-6">
              <p className="font-semibold text-white">Grievance</p>
                <p className="flex items-center gap-2">
             <FaPhoneAlt className="text-blue-400" />+91 9000000000</p>
              <p>📧 support@care4laborindia.com</p>
            </div>
          </div>

    
          <div>
            <h2 className="text-white text-xl font-semibold mb-4">Company</h2>

            <div className=" flex flex-col space-y-2 mb-6">
             <a href="" className="hover:text-white">Privacy Policy</a>
              <a href="" className="hover:text-white">Refund Policy</a>
              <a href="" className="hover:text-white">Terms & Conditions</a>
            </div>

            <h2 className="text-white text-xl font-semibold mb-3">
              Candidate Portal
            </h2>

            <div className="flex gap-4 text-xl mt-4">
              <FaGlobe className="cursor-pointer hover:text-white"/>
              <FaFacebook className="cursor-pointer hover:text-white"/>
              <FaInstagram className="cursor-pointer hover:text-white"/>
              <FaYoutube className="cursor-pointer hover:text-white"/>
            </div>

            <p className="text-sm mt-6 leading-relaxed">
              Care4LaborIndia Pvt Ltd is committed to connecting skilled
              candidates with global employment opportunities while ensuring
              transparent and ethical recruitment practices.
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm">
          © 2026 Care4LaborIndia Pvt Ltd. All Rights Reserved.
        </div>

      </div>
    </footer>
 

    </div>
  )
}

export default Jobs