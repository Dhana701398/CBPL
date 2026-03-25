import { memo } from 'react';
import { FaArrowRight } from "react-icons/fa";

const Blog = () => {
  return (
    <div id="blog">

      {/* HERO */}
      <section className="py-12 sm:py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-r from-black via-teal-900 to-teal-700 text-white flex justify-center">

        <div className="max-w-6xl mx-auto text-center sm:text-left">

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 md:mb-8">
            Discover <span className="text-white">Care4LaborIndia</span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed px-0 sm:px-6 md:px-12 font-serif">
            Care4LaborIndia has facilitated the relocation of thousands of skilled
            Indian candidates to multiple countries, establishing itself as one of
            India’s trusted global workforce mobility platforms.
          </p>

        </div>

      </section>


      {/* BLOG + SIDEBAR */}
      <section className="py-10 sm:py-14 md:py-16 px-3 sm:px-6 bg-gray-100">

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-10">

          {/* LEFT BLOGS */}
          <div className="col-span-2 space-y-5 sm:space-y-7 md:space-y-9">

            {[1,2,3,4,5,6].map((_,i)=>(
              <div key={i} className="flex flex-col sm:flex-row gap-3 sm:gap-6 bg-white p-3 sm:p-4 rounded-xl shadow hover:shadow-lg transition">

                <img
                  src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2026/02/12.png?lossy=1&strip=1&webp=1"
                  className="w-full sm:w-52 md:w-60 h-[160px] sm:h-40 object-cover rounded-lg flex-shrink-0"
                  alt=""
                />

                <div className="flex flex-col justify-between">

                  <h2 className="text-sm sm:text-lg md:text-xl font-semibold mb-1 leading-tight break-words">
                    Ausbildung After 12th: A Structured Career Path In Germany For Indian Students
                  </h2>

                  <p className="text-gray-500 text-[11px] sm:text-sm mb-2">
                    February 25, 2026
                  </p>

                  <p className="text-gray-700 text-[12px] sm:text-base mb-2 line-clamp-2 sm:line-clamp-3">
                    After completing 12th, students can explore different professional
                    pathways based on their interests and career goals.
                  </p>

                  <a className="text-blue-600 text-sm font-semibold flex items-center gap-2 cursor-pointer hover:gap-3">
                    Read More <FaArrowRight className="text-xs"/>
                  </a>

                </div>

              </div>
            ))}

          </div>


          {/* RIGHT SIDEBAR */}
          <div className="bg-white p-2 sm:p-5 md:p-6 rounded-xl shadow-md w-full h-fit">

            <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-3 sm:mb-5 border-b pb-2">
              Most Read
            </h3>

            <div className="space-y-3 sm:space-y-4">

              {[
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/09/image.jpg",
                  text: "How Indian Youth Can Now Find Smoother Pathways to Work in New Zealand and Beyond"
                },
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/07/MB_BLOG_POST_v2-01-01-01-02-02-768x461.jpg",
                  text: "Exploring Ausbildung Courses in Germany: A Roadway for Indian Youth"
                },
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/07/MB_BLOG_POST_v2-01-1-1-768x461.jpg",
                  text: "Looking to Work in Germany in Food Processing? Here’s Your 2025 Guide"
                },
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/05/Learn-Settle-in-Germany-768x461.jpg",
                  text: "Work, Learn & Settle in Germany: A Guide to Ausbildung for Indian Youth"
                },
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/05/Work-Visa-768x461.jpg",
                  text: "Are You Eligible for a Work Visa? A Step-by-Step Guide for Indian Candidates."
                },
                {
                  img: "https://b3975218.smushcdn.com/3975218/wp-content/uploads/2025/04/MB_Banner-07-768x518.jpg",
                  text: "Understanding Germany’s Dual Vocational Training System: Ausbildung Program"
                }
              ].map((item, i) => (

                <div key={i} className="flex gap-2 items-start">

                  <img
                    src={item.img}
                    alt=""
                    className="w-[50px] h-[45px] sm:w-20 sm:h-16 object-cover rounded-md "
                  />

                  <p className="text-[11px] sm:text-sm md:text-base font-medium text-gray-800 leading-tight ">
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default memo(Blog);