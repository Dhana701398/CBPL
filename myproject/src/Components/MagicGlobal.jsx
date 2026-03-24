import { memo, useState } from 'react';
import country, { gallery, timelineData, Expertise, steps,faqItems,partnerLogos } from '../Data/details';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const MagicGlobal = () => {
const [openForm, setOpenForm] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleStep = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const [activeFAQ, setActiveFAQ] = useState(null);
  const toggleFAQ = (index) => {
  setActiveFAQ(activeFAQ === index ? null : index);
};

  return (
    <>
      {/* section 01 */}
    <section className='text-center'>

  <div className="relative bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white overflow-hidden">
    
    {/* Floating Background Shapes */}
    <div className="absolute -top-16 -left-16 w-40 sm:w-60 md:w-72 h-40 sm:h-60 md:h-72 bg-blue-300/20 rounded-full animate-pulse-slow"></div>
    <div className="absolute -bottom-24 -right-24 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-indigo-400/20 rounded-full animate-spin-slow"></div>
    <div className="absolute top-1/2 left-1/4 w-24 sm:w-32 md:w-40 h-24 sm:h-32 md:h-40 bg-cyan-300/10 rounded-full animate-pulse-slow"></div>

    {/* Hero Content */}
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 md:py-32 text-center">

      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold leading-tight animate-fadeInUp">
        Sourcing Talent for <br className="hidden md:inline" /> Employers Worldwide
      </h1>

      {/* CTA Button */}
      <div className="mt-6 sm:mt-8 md:mt-10">
        <button className="px-6 sm:px-8 md:px-10 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg bg-gradient-to-r from-blue-800 to-indigo-800 text-white font-semibold rounded-3xl shadow-xl hover:scale-105 transition">
          Explore Countries
        </button>
      </div>

    </div>

    {/* Decorative Lines */}
    <svg className="absolute top-0 left-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" y1="0" x2="100%" y2="100%" stroke="white" strokeOpacity="0.05" strokeWidth="2" />
      <line x1="100%" y1="0" x2="0" y2="100%" stroke="white" strokeOpacity="0.05" strokeWidth="2" />
    </svg>

  </div>


  {/* COUNTRIES SECTION */}
  <section className='py-6 sm:py-8'>

  <p className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl font-medium text-gray-600 max-w-3xl mx-auto px-4 text-center leading-relaxed">
    Select your country to view more details.
  </p>

  {/* FIX: grid maintain instead of flex mix */}
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 
  gap-4 sm:gap-6 py-6 bg-white mt-5 px-4 max-w-7xl mx-auto place-items-center">

    {country.map((item) => (
      <div
        key={item.id}
        className="w-full max-w-[140px] sm:max-w-[180px] md:max-w-[200px] flex flex-col items-center rounded-lg"
      >

        <img
          src={item.image}
          alt={item.name}
          className="w-full h-24 sm:h-28 md:h-32 object-cover rounded-lg border border-gray-300
          shadow-sm hover:shadow-lg transition duration-300"
        />

        <h3 className="w-full mt-1 p-1 text-center text-gray-800 font-semibold text-xs sm:text-sm md:text-base font-sans
        shadow-sm hover:shadow-md transition duration-300 bg-gray-100 rounded-b-lg">
          {item.name}
        </h3>

      </div>
    ))}

  </div>

</section>

</section>

     {/* section 02 */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-10 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-20">

  {/* Heading Section */}
  <div className="max-w-5xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
      Hire Skilled Talent from India – The Trusted Way
    </h1>

    <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed px-2 sm:px-0">
      Magic Billion helps global companies hire trained, motivated Indian professionals across industries.
      Backed by years of experience, robust infrastructure, and partnerships with Indian and foreign
      governments, we offer end-to-end recruitment solutions that save you time, reduce costs, and
      ensure long-term workforce success.
    </p>
  </div>

  {/* Content Section */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">

    {/* Image */}
    <div className="relative group">
      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition"></div>

      <img
        src="https://magicbillion.in/wp-content/uploads/2025/03/20250324_112206.jpg"
        alt="Professional meeting"
        className="relative rounded-2xl shadow-xl object-cover w-full h-[220px] sm:h-[300px] md:h-[350px] lg:h-full transform group-hover:scale-105 transition duration-500"
      />

      <p className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] sm:text-xs md:text-sm text-center px-2 sm:px-3 py-1 rounded w-[95%] sm:w-[85%]">
        Global employers visit Magic Billion HQ in India frequently for interviews and partnerships.
      </p>
    </div>

    {/* Content */}
    <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12 rounded-2xl shadow-xl border border-gray-100">

      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6 md:mb-8">
        Why Employers Trust Magic Billion
      </h2>

      <ul className="space-y-4 sm:space-y-6">

        <li className="flex gap-3 sm:gap-4">
          <div className="bg-blue-100 text-blue-600 p-2 rounded-lg flex items-center justify-center min-w-[30px]">
            ✓
          </div>
          <div>
            <span className="font-semibold text-gray-900 text-sm sm:text-base">
              End-to-End Hiring Support
            </span>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              From sourcing and screening to skilling, certification,
              documentation, visa processing, and relocation—everything
              is handled seamlessly.
            </p>
          </div>
        </li>

        <li className="flex gap-3 sm:gap-4">
          <div className="bg-green-100 text-green-600 p-2 rounded-lg flex items-center justify-center min-w-[30px]">
            ✓
          </div>
          <div>
            <span className="font-semibold text-gray-900 text-sm sm:text-base">
              Government-Approved & Licensed
            </span>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              Certified by the Government of India and partnered with
              multiple state governments and international authorities.
            </p>
          </div>
        </li>

        <li className="flex gap-3 sm:gap-4">
          <div className="bg-purple-100 text-purple-600 p-2 rounded-lg flex items-center justify-center min-w-[30px]">
            ✓
          </div>
          <div>
            <span className="font-semibold text-gray-900 text-sm sm:text-base">
              Trained and Job-Ready Candidates
            </span>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              Candidates receive technical training, German language
              preparation (up to B1 level), and cultural integration training.
            </p>
          </div>
        </li>

        <li className="flex gap-3 sm:gap-4">
          <div className="bg-orange-100 text-orange-600 p-2 rounded-lg flex items-center justify-center min-w-[30px]">
            ✓
          </div>
          <div>
            <span className="font-semibold text-gray-900 text-sm sm:text-base">
              Transparent Online Tracking
            </span>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              Track every stage of hiring in real-time through our
              custom Salesforce platform for complete transparency.
            </p>
          </div>
        </li>

      </ul>

      {/* BUTTON FIX */}
      <div className="flex justify-center lg:justify-start">
        <button
          onClick={() => window.location.href = "tel:+919876543210"}
          className="bg-blue-600 text-white font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-2xl shadow-lg hover:scale-105 transition duration-300 mt-6 sm:mt-8 md:mt-10"
        >
          Send Us Your Enquiry
        </button>
      </div>

    </div>

  </div>

</section>

 {/* section 03 */}
      <section className="py-16 px-4 sm:px-8 lg:px-20 text-center bg-white">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
          Proven Results - Global Impact
        </h1>

        <div className="max-w-5xl mx-auto bg-slate-900 text-white rounded-xl shadow-lg
  grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-600">

          <div className="py-8 px-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">
              2500+
            </h1>
            <p className="text-gray-300 text-sm sm:text-base">
              Candidates Placed
            </p>
          </div>


          <div className="py-8 px-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-green-400 mb-2">
              200+
            </h1>
            <p className="text-gray-300 text-sm sm:text-base">
              Global Employers
            </p>
          </div>


          <div className="py-8 px-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-orange-400 mb-2">
              100%
            </h1>
            <p className="text-gray-300 text-sm sm:text-base">
              Visa Success Rate
            </p>
          </div>

        </div>

      </section>
  
   {/* section 04 */}
      <section className="relative bg-gray-50 py-20 px-6 lg:px-20 overflow-hidden mt-10">

        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

          {/* Text Box */}
          <div className="lg:w-3/6 bg-white rounded-3xl shadow-2xl p-5 lg:p-12 text-center
           lg:text-left transform hover:scale-105 transition-transform duration-300">

            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Looking for Qualified Talent?
            </h1>
            <p className="text-gray-700 text-sm sm:text-lg mb-4 lg:mb-8">
              Magic Billion provides complete, end-to-end recruitment solutions to help you hire skilled workers and trainees from India seamlessly.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:from-blue-700 hover:to-blue-500 transition-all duration-300" onClick={()=>window.location.href = "tel: +919876543210"}>
              Talk To Us
            </button>
          </div>

          {/* Image Box */}
          <div className="lg:w-5/6 relative flex justify-center">
            <img
              src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/03/image-8.jpg?lossy=1&strip=1&webp=1"
              alt="Qualified Talent"
              className="rounded-3xl shadow-2xl w-full max-w-md lg:max-w-full object-cover z-10
              transform hover:scale-105 transition-transform duration-300"
            />
            {/* Accent behind image */}
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500 rounded-full opacity-30 blur-2xl z-0"></div>
          </div>

        </div>

      </section>

 {/* section 05 */}
     <section className="py-10 sm:py-14 md:py-16 mt-6 sm:mt-10">

  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-10 px-4 leading-snug">
    Taking Indian talent across the globe
  </h1>

  <div className="max-w-7xl mx-auto px-4 sm:px-6">

    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      loop
      spaceBetween={16}

      className="
      [&_.swiper-button-next]:text-white 
      [&_.swiper-button-prev]:text-white 
      [&_.swiper-button-next]:hidden sm:[&_.swiper-button-next]:block
      [&_.swiper-button-prev]:hidden sm:[&_.swiper-button-prev]:block
      "

      breakpoints={{
        320: { slidesPerView: 1 },
        480: { slidesPerView: 1.2 },
        640: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      }}
    >

      {gallery.map((item, index) => (
        <SwiperSlide key={index}>
          <img
            src={item.image}
            alt=""
            className="w-full h-[220px] sm:h-[260px] md:h-[300px] lg:h-[350px] object-cover rounded-xl"
          />
        </SwiperSlide>
      ))}

    </Swiper>

  </div>

</section>


      {/* fixed image */}
      <section>
        <div
          className="bg-[url('https://magicbillion.in/wp-content/uploads/2024/12/Retreat-Photo-1024x672.png')] 
               bg-scroll md:bg-fixed bg-cover bg-center
               min-h-[200px] sm:min-h-[300px] md:min-h-[400px] lg:min-h-[500px]
               w-full"
        >
        </div>
      </section>
  
   {/* section 07 */}
      <section className="bg-gradient-to-b from-white to-blue-50 h-full lg:pb-52">
        <div className="max-w-7xl mx-auto py-16 px-10 md:px-24 ">

          {/* Heading */}
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-16 lg:mb-72">
            Our Journey
          </h2>

          <div className="relative">

            {/* Timeline Line */}
            <div className="absolute 
        top-0 left-4 h-full w-1 
        bg-gradient-to-b from-blue-400 to-blue-600
        lg:top-1/2 lg:left-0 lg:w-full lg:h-1 lg:bg-gradient-to-r">
            </div>

            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-14 lg:gap-0">

              {timelineData.map((item, index) => {
                const Icon = item.icon;
                const isTop = index % 2 === 0;

                return (
                  <div key={index} className="relative flex lg:flex-col items-start lg:items-center">

                    {/* Icon */}
                    <div className="z-10 relative">
                      <div className="w-12 h-12 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center
                       text-blue-600 shadow-md">
                        <Icon />
                      </div>

                      {/* subtle pulse ring */}
                      <div className="absolute inset-0 rounded-full border-2 border-blue-300 animate-ping opacity-40"></div>
                    </div>

                    {/* Card */}
                    <div
                      className={`
                  ml-6 lg:ml-0 lg:absolute lg:w-64 xl:w-72
                  ${isTop ? "lg:bottom-20" : "lg:top-20"}
                `}
                    >
                      <div className="bg-white border border-blue-100 p-3 rounded-xl shadow-sm hover:shadow-xl
                       transition duration-300 hover:-translate-y-1 ">

                        <span className="text-blue-500 text-sm  font-semibold">
                          {item.year}
                        </span>

                        <h3 className="font-bold text-[12px] md:text-lg text-blue-900 mt-1">
                          {item.title}
                        </h3>

                        <p className="text-gray-600 text-sm mt-1 md:mt-2 leading-relaxed ">
                          {item.description}
                        </p>

                      </div>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

       {/* section 08 */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-20 relative">
            {/* Top Decorative Circle */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-20 blur-2xl"></div>

            {/* Heading with Gradient Highlight */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Industries We <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500">Serve</span>
            </h2>

            {/* Subheading */}
            <p className="text-gray-600 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
              We connect skilled professionals and trainees with leading industries across multiple sectors, ensuring opportunities match expertise.
            </p>

            {/* Bottom Decorative Line */}
            <div className="mt-6 w-28 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 rounded-full mx-auto"></div>
          </div>
          {/* Layout */}
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left Side */}
            <div className="lg:w-1/3">
              <div className="lg:sticky top-24">
                <h3 className="text-2xl font-semibold text-blue-800 mb-4">
                  Our Expertise
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 mb-6"></div>
                <p className="text-gray-600 leading-relaxed">
                  We specialize in placing qualified professionals across a wide
                  range of industries, ensuring quality, efficiency, and long-term success.
                </p>
              </div>
            </div>

            {/* Right Side */}
            <div className="lg:w-2/3 space-y-10">

              {/* Item */}
              {Expertise.map((section, index) => (
                <div
                  key={index}
                  className="group border-l-4 border-blue-100 pl-6 hover:border-blue-600 transition"
                >
                  {/* Title */}
                  <h4 className="text-xl font-semibold text-blue-900 mb-3">
                    {section.title}
                  </h4>

                  {/* Items */}
                  <div className="flex flex-wrap gap-3">
                    {section.items.map((item, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-blue-800 text-sm px-3 py-1 rounded-full border border-blue-100 cursor-pointer"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

       {/* section 09 */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">

          {/* Header */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Expertise & Training
          </h2>
          <p className="text-gray-600 text-lg md:text-xl mb-16">
            We provide world-class training and seamless placements for professionals across industries.
          </p>

          {/* Expertise Grid */}
          <div className="grid md:grid-cols-3 gap-12">

            {/* Card 1 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">Qualified Specialists</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Our team consists of trained specialists with industry-standard qualifications, ready to deliver excellence.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">Industry Coverage</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Skilled professionals for IT, manufacturing, healthcare, and more to meet every industry requirement.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">Pre-trained in India</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Candidates learn German language and technical skills before deployment to Germany.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 .34-.03.67-.08 1h2.02c.05-.33.06-.66.06-1 0-4.42-3.58-8-8-8z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">Fast Recruitment</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Streamlined preparation ensures deployment to Germany within 4–5 months.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 13h2v-2H3v2zm4 0h14v-2H7v2z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">Trainee Placement</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Strategic placements across industries to build strong career foundations.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <svg className="w-8 h-8 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L2 12h3v8h14v-8h3L12 3z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900">German Training</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Certified German courses up to B1 level, taught by Goethe-Institute certified instructors.
              </p>
            </div>

          </div>

          {/* Highlight / Support Section */}
          <div className="mt-16 bg-blue-50 border-l-4 border-blue-600 rounded-xl p-8 md:flex items-center gap-6">
            <svg className="w-12 h-12 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Post-Arrival Support</h3>
              <p className="text-gray-700 leading-relaxed">
                After arrival in Germany, we provide six months of professional support for smooth integration and career growth.
              </p>
            </div>
          </div>

        </div>
      </section>
      {/* fixed image */}
      <section>
        <div
          className="bg-[url('https://magicbillion.in/wp-content/uploads/2025/03/co-founder-aditi-banerjee.jpg')] 
               bg-scroll md:bg-fixed bg-cover bg-center
               min-h-[400px] sm:min-h-[500px] md:min-h-[640px] 
               flex items-center"
        >
          {/* Content */}
          <div className="max-w-full sm:max-w-xl md:max-w-2xl 
                    ml-4 sm:ml-8 md:ml-16 
                    px-4 sm:px-6 py-6 
                     text-white">

            {/* Quote */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed font-medium font-serif">
              “Since 2019, we have established ourselves as a market leader in Germany by delivering tailored workforce solutions and placing highly skilled Indian professionals with precision and care.”
            </p>

            {/* Divider */}
            <div className="w-10 sm:w-14 h-[2px] bg-white/70 my-4 sm:my-5"></div>

            {/* Author */}
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide">
              Aditi Banerjee
            </h3>
            <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-white mt-1">
              CEO & Co-Founder
            </p>

          </div>
        </div>
      </section>




      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center leading-snug">
            Our <span className="text-blue-600 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">8-Step Process</span>
            <br className="hidden sm:block" />
            simplifies international talent search
          </h2>

          {/* Optional decorative line below */}
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-12"></div>

          <div className="flex flex-col space-y-10">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} items-center lg:space-x-6 lg:space-x-reverse`}>

                {/* Step Badge */}
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-bold rounded-full flex items-center justify-center text-lg shadow-lg z-10 -mb-6 lg:mb-0">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 w-full lg:w-3/4">
                  <button
                    onClick={() => toggleStep(index)}
                    className="w-full flex justify-between items-center px-5 py-4 focus:outline-none"
                  >
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 text-left">
                      {step.title}
                    </h3>
                    <span className="text-xl text-gray-600">{activeIndex === index ? "-" : "+"}</span>
                  </button>

                  <div
                    className={`px-5 pb-5 text-gray-700 text-sm sm:text-sm leading-relaxed transition-all duration-300 ease-in-out ${activeIndex === index
                        ? "max-h-[1000px] opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                      }`}
                  >
                    {step.content}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

<section className="py-16 bg-gray-50">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 flex flex-col lg:flex-row gap-12">

    {/* Left Div - Intro */}
    <div className="flex-1 text-center lg:text-left space-y-6">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
        Frequently Asked Questions
      </h2>
      <div className="w-24 h-1 mx-auto lg:mx-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
      <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
        The recruitment of international skilled workers is often fraught with prejudices – which we would like to refute for you.
      </p>
    </div>

    {/* Right Div - FAQ List */}
    <div className="flex-1 space-y-4">
      {faqItems.map((faq, index) => (
        <div key={index} className="group">
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex justify-between items-center text-left focus:outline-none py-3 px-4 rounded-lg transition bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50"
          >
            <span className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-blue-600">
              {faq.question}
            </span>
            <span className={`text-2xl font-bold transition-transform duration-300 ${activeFAQ === index ? "rotate-45 text-blue-600" : ""}`}>
              +
            </span>
          </button>

          {/* Content */}
          <div
            className={`mt-2 text-gray-700 text-sm sm:text-base leading-relaxed px-4 transition-all duration-300 ease-in-out overflow-hidden ${
              activeFAQ === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

<section className="py-24 bg-gray-50">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6  place-items-center">

      {partnerLogos.map((src, index) => (
        <div key={index} className="transition-transform hover:scale-105 ">
          <img
            src={src}
            alt={`Partner ${index + 1}`}
            className="w-28 sm:w-32 md:w-36 lg:w-44 object-contain rounded-full"
          />
        </div>
      ))}

    </div>
  </div>
</section>

<section className="relative bg-blue-600 py-20">
  <div className="max-w-3xl mx-auto px-6 text-center relative z-10">

    {/* Medium Text Card */}
    <div className="bg-white rounded-2xl shadow-lg p-3 md:p-5">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
        Hire Skilled Professionals from India
      </h2>
      <p className="text-gray-700 text-base sm:text-lg mb-6">
        Send us your enquiry, and we’ll connect you with the right talent efficiently and transparently.
      </p>
      <a
        href="/contact"
        className="inline-block bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium py-2.5 px-6 rounded-lg shadow hover:scale-105 transform transition-all duration-300" onClick={()=>window.location.href = "tel:+919876543210"}
      >
        Send Enquiry
      </a>
    </div>

  </div>

  {/* Background Accent */}
  <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-700 rounded-l-full -z-0 hidden lg:block"></div>
</section>
    </>
  );
};

export default memo(MagicGlobal);