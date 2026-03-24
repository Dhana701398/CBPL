import { memo } from 'react';
import {
  FaFlag,
  FaClipboardCheck,
  FaComments,
  FaLightbulb,
  FaStopwatch,
} from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";






  
const About = () => {
  return (
    <div id="about">
     
   <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-slate-800 text-white">

<div className="max-w-6xl mx-auto text-center">

<h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-5 sm:mb-6 md:mb-7 tracking-wide">
About <span className="text-blue-400">Care4LaborIndia</span>
</h2>

<p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl mx-auto">
Care4LaborIndia is a global talent mobility organization connecting skilled
Indian youth with verified international job opportunities. We collaborate
closely with government bodies, state governments, and sector skill councils
to help transform global career opportunities into reality.
</p>

<p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl mx-auto">
Through active partnerships across states such as Telangana and Haryana,
we enable young professionals to access overseas opportunities across
diverse sectors including healthcare, hospitality, engineering,
agriculture, food production, and retail industries.
</p>

<p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl mx-auto">
Recognized and trusted by the Ministry of External Affairs, India, and
global authorities, our initiatives have received appreciation from
international governments and institutions supporting workforce mobility.
</p>

<p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl mx-auto">
At Care4LaborIndia, we provide complete end-to-end services for both
candidates and employers — from sourcing, training, and skill assessments
to documentation, visa processing, and destination support.
</p>

<div className="mt-10 sm:mt-12 md:mt-14">
<button className="bg-blue-500 px-6 sm:px-8 md:px-10 py-2 sm:py-3 rounded-lg font-semibold
hover:bg-blue-600 hover:scale-105 transition duration-300 shadow-lg text-sm sm:text-base">
Know More About IndiaWorks
</button>
</div>

</div>

</section>


  <section className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-gray-50">

<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 items-center">

{/* Text Side */}
<div>

<h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight">
Team That Delivers  
<span className="text-blue-600"> The Impact</span>
</h2>

<p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-5">
At the heart of <span className="font-semibold">Care4LaborIndia</span> is a
team of passionate individuals committed to making global careers possible
for Indian youth. From candidate counseling to employer engagement,
visa processing, and post-placement support, our team ensures a seamless
experience.
</p>

<p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
Their dedication, attention to detail, and belief in meaningful change power
Care4LaborIndia’s success. Together, we are not just creating verified job
opportunities — we are building futures.
</p>

</div>

{/* Image Side */}
<div className="flex justify-center">

<div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-xl w-full max-w-md md:max-w-none">

<img
src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200"
alt="team"
className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover transition duration-700 hover:scale-105"
/>

</div>

</div>

</div>

</section>

{/* 
section 03 */}

<div className="bg-gray-50 py-8 sm:py-10 md:py-12 px-4 sm:px-6">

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
    


    {/* section 04 */}
        <section className="pt-10 sm:pt-14 md:pt-16 px-4 sm:px-6 bg-gray-100">

  <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">

      {/* Vision */}
      <div className="bg-teal-700 text-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg 
      transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Vision</h2>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          To be the #1 company sending Indian talent abroad, with a
          deep focus on quality.
        </p>

      </div>

      {/* Mission */}
      <div className="bg-teal-700 text-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg 
      transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Mission</h2>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          To empower Indian talent by providing comprehensive,
          high-quality pathways to global opportunities while
          fostering trust and excellence in every step.
        </p>

      </div>

    </div>

    {/* Values */}
    <div className="bg-red-800 text-white p-6 sm:p-8 md:p-12 rounded-xl">

      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-10">
        Values
      </h2>

      <div className="flex flex-wrap justify-center sm:justify-between gap-6 text-center">

        {/* Value */}
        <div className="w-28 sm:w-32 md:w-40 group">
          <div className="bg-white text-gray-800 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto rounded-full 
          flex items-center justify-center mb-3 sm:mb-4 text-xl sm:text-2xl
          transition duration-500 hover:scale-110 hover:rotate-12">
            <FaFlag />
          </div>
          <p className="text-xs sm:text-sm md:text-base">Believe in the Mission</p>
        </div>

        <div className="w-28 sm:w-32 md:w-40 group">
          <div className="bg-white text-gray-800 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto rounded-full 
          flex items-center justify-center mb-3 sm:mb-4 text-xl sm:text-2xl
          transition duration-500 group-hover:scale-110 group-hover:rotate-12">
            <FaClipboardCheck />
          </div>
          <p className="text-xs sm:text-sm md:text-base">Performance & Accountability</p>
        </div>

        <div className="w-28 sm:w-32 md:w-40 group">
          <div className="bg-white text-gray-800 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto rounded-full 
          flex items-center justify-center mb-3 sm:mb-4 text-xl sm:text-2xl
          transition duration-500 group-hover:scale-110 group-hover:rotate-12">
            <FaComments />
          </div>
          <p className="text-xs sm:text-sm md:text-base">Transparent & Respectful</p>
        </div>

        <div className="w-28 sm:w-32 md:w-40 group">
          <div className="bg-white text-gray-800 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto rounded-full 
          flex items-center justify-center mb-3 sm:mb-4 text-xl sm:text-2xl
          transition duration-500 group-hover:scale-110 group-hover:rotate-12">
            <FaLightbulb />
          </div>
          <p className="text-xs sm:text-sm md:text-base">Strong Will to Win</p>
        </div>

        <div className="w-28 sm:w-32 md:w-40 group">
          <div className="bg-white text-gray-800 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto rounded-full 
          flex items-center justify-center mb-3 sm:mb-4 text-xl sm:text-2xl
          transition duration-500 group-hover:scale-110 group-hover:rotate-12">
            <FaStopwatch />
          </div>
          <p className="text-xs sm:text-sm md:text-base">Be Quick & Agile</p>
        </div>

      </div>

    </div>

  </div>

</section>



    {/* section 05 */}
   <section className="pt-12 sm:pt-16 md:pt-24 px-4 sm:px-6 bg-gray-100">

<div className="max-w-6xl mx-auto">

<h2 className="text-xl sm:text-3xl md:text-4xl font-semibold text-center mb-8 sm:mb-10 md:mb-12">
  Pillars Of <span className="text-teal-600">Care4LaborIndia</span>
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">

{/* Card 1 */}
<div className="bg-blue-100 p-4 sm:p-5 rounded-xl shadow-md 
hover:-translate-y-2 hover:shadow-xl transition duration-300">

<img
src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Mask-group.png?lossy=1&strip=1&webp=1"
alt="Basab Banerjee"
className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover rounded-lg mb-3 sm:mb-4"
/>

<h3 className="text-base sm:text-lg md:text-xl font-semibold text-teal-700">
Basab Banerjee
</h3>

<p className="text-gray-700 text-xs sm:text-sm">
Co-Founder and President
</p>

</div>

{/* Card 2 */}
<div className="bg-blue-100 p-4 sm:p-5 rounded-xl shadow-md 
hover:-translate-y-2 hover:shadow-xl transition duration-300">

<img
src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Mask-group-1.png?lossy=1&strip=1&webp=1"
alt="Aditi Banerjee"
className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover rounded-lg mb-3 sm:mb-4"
/>

<h3 className="text-base sm:text-lg md:text-xl font-semibold text-teal-700">
Aditi Banerjee
</h3>

<p className="text-gray-700 text-xs sm:text-sm">
Co-Founder and Chief Executive Officer
</p>

</div>

</div>

</div>

</section>



{/* section 06 */}

<section className="px-4 sm:px-6 bg-gray-100">

<div className="max-w-7xl mx-auto">

<h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-center pb-8 sm:pb-10 md:pb-12 pt-12 sm:pt-16 md:pt-24">
Advisory <span className="text-teal-600">Board</span>
</h2>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">

{/* Card 1 */}
<div className="group bg-white rounded-2xl shadow-lg overflow-hidden
transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

<div className="overflow-hidden">
<img
src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Mask-group-2.png?lossy=1&strip=1&webp=1"
alt="Dilip Chenoy"
className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover transition duration-500 group-hover:scale-110"
/>
</div>

<div className="p-4 sm:p-5 md:p-6 text-center">

<h3 className="text-base sm:text-lg md:text-xl font-semibold text-teal-700">
Mr Dilip Chenoy
</h3>

<p className="text-xs sm:text-sm text-gray-600 mt-1">
Member of Advisory Board
</p>

</div>

</div>

{/* Card 2 */}
<div className="group bg-white rounded-2xl shadow-lg overflow-hidden
transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

<div className="overflow-hidden">
<img
src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Mask-group-3.png?lossy=1&strip=1&webp=1"
alt="Abha Thorat Shah"
className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover transition duration-500 group-hover:scale-110"
/>
</div>

<div className="p-4 sm:p-5 md:p-6 text-center">

<h3 className="text-base sm:text-lg md:text-xl font-semibold text-teal-700">
Ms Abha Thorat Shah
</h3>

<p className="text-xs sm:text-sm text-gray-600 mt-1">
Member of Advisory Board
</p>

</div>

</div>

{/* Card 3 */}
<div className="group bg-white rounded-2xl shadow-lg overflow-hidden
transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

<div className="overflow-hidden">
<img
src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/Dr.-Handirk-von-Ungern-.png?lossy=1&strip=1&webp=1"
alt="Dr Handirk"
className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover transition duration-500 group-hover:scale-110"
/>
</div>

<div className="p-4 sm:p-5 md:p-6 text-center">

<h3 className="text-base sm:text-lg md:text-xl font-semibold text-teal-700">
Dr. Handirk von Ungern-Sternberg
</h3>

<p className="text-xs sm:text-sm text-gray-600 mt-1">
Member of Advisory Board
</p>

</div>

</div>

</div>

</div>

</section>



{/* section 07 */}
<section className="pt-12 sm:pt-16 md:pt-24 px-4 sm:px-6 bg-gray-100">

<div className="max-w-7xl mx-auto">

<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-12 md:mb-16">
<span className="text-teal-600">Leadership</span> Team
</h2>

{/* TOP GRID */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-10 sm:mb-12">

{/* CARD 1 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/10/Namit.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Namit Grover</h3>
<p className="text-xs sm:text-sm font-medium text-teal-600 mb-2">General Manager- Delivery and Client Success</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Namit leads client engagement from onboarding to deployment. He ensures delivery meets expectations and builds lasting relationships with global partners.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

{/* CARD 2 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/12/Vaseem.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Vaseem Zaidi</h3>
<p className="text-xs sm:text-sm font-medium text-teal-600 mb-2">General Manager - State Engagements and Channel Partners</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Vaseem drives collaborations with state governments and partners. He manages regional coordination and compliance to support Magic Billion’s on-ground expansion.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

{/* CARD 3 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/12/shalini.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Shalini Kumari</h3>
<p className="text-xs sm:text-sm font-medium text-teal-600 mb-2">Manager - Human Resources</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Shalini manages HR functions across hiring, engagement, and compliance, helping build a motivated and values-driven team culture.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

{/* CARD 4 */}
<div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/12/vinay.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Vinay Bhoj</h3>
<p className="text-xs sm:text-sm font-medium text-teal-600 mb-2">Sr. Business Analyst</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Vinay brings data-driven insights to operations, enabling better decisions, improved efficiency, and performance tracking across functions.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

</div>

{/* BOTTOM GRID */}
<div className="flex flex-wrap justify-center gap-6 sm:gap-8">

{/* CARD 5 */}
<div className="w-full sm:w-[260px] md:w-[300px] bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/01/ANWAR.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Anwar Ali</h3>
<p className="text-xs sm:text-sm text-teal-600">Sr. Manager - Training Operations</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Anwar ensures smooth execution of training programs, aligning trainers, candidates, and schedules to maintain quality and timely delivery
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

{/* CARD 6 */}
<div className="w-full sm:w-[260px] md:w-[300px] bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/12/hareem.jpg?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">HareRam Gaur</h3>
<p className="text-xs sm:text-sm text-teal-600">Senior Manager – State Engagement and Channel Partners</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
HareRam drives regional engagement through government and partner networks, helping expand Magic Billion’s on-ground reach and compliance.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

{/* CARD 7 */}
<div className="w-full sm:w-[260px] md:w-[300px] bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg group transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
<img src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/07/Manoj-1-1024x1024.png?lossy=1&strip=1&webp=1"
className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover rounded-xl mb-4 transition duration-500 group-hover:scale-105"/>
<h3 className="text-lg sm:text-xl font-semibold text-gray-800">Manoj Semwal</h3>
<p className="text-xs sm:text-sm text-teal-600">Senior Manager – Revenue Generation</p>
<p className="text-xs sm:text-sm text-gray-600 mb-4">
Manoj supports business growth by aligning sales initiatives with delivery operations, contributing to scalable and sustainable revenue.
</p>
<div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-blue-50 shadow">
<FaLinkedinIn className="text-blue-700 text-xs sm:text-sm"/>
</div>
</div>

</div>

</div>

</section>



{/* section 08 */}
<section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-gray-100">

<div className="max-w-7xl mx-auto">

<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 md:mb-20">
Our <span className="text-teal-600">Journey</span>
</h2>

{/* Timeline */}
<div className="relative overflow-x-auto scroll-smooth">

{/* Line */}
<div className="absolute top-5 left-0 w-full h-[2px] bg-gray-300 hidden md:block"></div>

<div className="flex justify-between text-center relative min-w-[900px] md:min-w-0 gap-6 md:gap-0 snap-x snap-mandatory">

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2018
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
Laying the Foundation
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
Care4LaborIndia started with a clear mission that laid the foundation for the company’s journey.
</p>
</div>

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2019
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
First Big Step
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
Our first batch of CNC fitters successfully reached Romania.
</p>
</div>

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2021
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
New Directions
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
We launched the new “Upskilling & Jobs” vertical and expanded into Germany.
</p>
</div>

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2022
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
Rapid Growth
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
With 10x growth since 2021, we connected employers with skilled candidates.
</p>
</div>

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2023
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
Global Impact
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
Operating in 15 countries, facilitating migration of 3000 Indians annually.
</p>
</div>

{/* Item */}
<div className="w-[160px] sm:w-[180px] flex-shrink-0 snap-start">
<div className="w-10 h-10 mx-auto bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
2024
</div>
<h3 className="mt-4 sm:mt-6 font-semibold text-base sm:text-lg">
Broadening Reach
</h3>
<p className="text-xs sm:text-sm text-gray-600 mt-2">
Expanded to Greece and Italy while launching language training centers.
</p>
</div>

</div>

</div>

</div>

</section>

 </div>

  );
};

export default memo(About);