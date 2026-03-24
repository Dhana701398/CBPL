import { memo, useState } from "react";
import d1 from "../assets/d1.png";
import { Link } from "react-router-dom";

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [jobsOpen, setJobsOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);

  return (
    <div>

     {/* HEADER */}
     <div className="flex justify-between items-center px-4 sm:px-6 md:px-10 py-2">

        <img src={d1} alt="logo" className="w-16 sm:w-20 md:w-28 h-16 sm:h-20 md:h-28 object-contain" />

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-4 font-medium">

          {/* 👉 YOUR ORIGINAL CODE SAME */}
          <Link to="/" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">Home</Link>

          <div className="relative group px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">
            <span className="flex items-center gap-1 cursor-pointer">Jobs ▾</span>

            <div className="absolute left-0 top-full w-44 bg-white text-black rounded-md shadow-lg border hidden group-hover:block z-10">
              <Link to="/international" className="block px-4 py-2 text-sm hover:bg-gray-100">International Jobs</Link>
              <Link to="/career" className="block px-4 py-2 text-sm hover:bg-gray-100">Career</Link>
            </div>
          </div>

          <Link to="/magicglobal" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">Global Employers</Link>
          <Link to="/gov" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">Govt/Non-Govt Partners</Link>

          <div className="relative group">
            <span className="flex items-center gap-1 px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md cursor-pointer">
              Training Centers ▾
            </span>

            <div className="absolute left-0 top-full w-56 z-50 bg-white text-black rounded-md shadow-lg border hidden group-hover:block">
              <Link to="/noida" className="block px-4 py-2 text-sm hover:bg-gray-100">Noida Training Center</Link>
              <Link to="/pune" className="block px-4 py-2 text-sm hover:bg-gray-100">Pune Training Center</Link>
              <Link to="/chandigarh" className="block px-4 py-2 text-sm hover:bg-gray-100">Chandigarh Training Center</Link>
              <Link to="/bangalore" className="block px-4 py-2 text-sm hover:bg-gray-100">Bangalore Training Center</Link>
              <Link to="/kurukshetra" className="block px-4 py-2 text-sm hover:bg-gray-100">Kurukshetra Training Center</Link>
            </div>
          </div>

          <Link to="/blog" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">Blog</Link>
          <Link to="/about" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md">About Us</Link>

          <span className="text-sm">Technology Partner</span>

          <div className="relative flex items-center"> 
            <div className="bg-blue-500 text-white px-4 py-1 text-sm font-semibold rounded-full shadow-md">
              Salesforce
            </div>
          </div>

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl p-2"
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU (FULL WIDTH CLEAN UI) */}
      <div
        className={`lg:hidden bg-white shadow-md overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px] py-4" : "max-h-0"
        }`}
      >

        <div className="flex flex-col px-6 space-y-4 text-sm font-medium">

          <Link to="/">Home</Link>

          {/* Jobs */}
          <div>
            <div
              onClick={() => setJobsOpen(!jobsOpen)}
              className="flex justify-between items-center cursor-pointer"
            >
              Jobs <span>{jobsOpen ? "▲" : "▼"}</span>
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                jobsOpen ? "max-h-40 mt-2" : "max-h-0"
              }`}
            >
              <div className="pl-4 space-y-2">
                <Link to="/international">International Jobs</Link>  <br />
                <Link to="/career">Career</Link>
              </div>
            </div>
          </div>

          <Link to="/magicglobal">Global Employers</Link> 
          <Link to="/gov">Govt/Non-Govt Partners</Link>

          {/* Training */}
          <div>
            <div
              onClick={() => setTrainingOpen(!trainingOpen)}
              className="flex justify-between items-center cursor-pointer"
            >
              Training Centers <span>{trainingOpen ? "▲" : "▼"}</span>
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                trainingOpen ? "max-h-60 mt-2" : "max-h-0"
              }`}
            >
              <div className="pl-4 space-y-2">
                <Link to="/noida">Noida</Link> <br />
                <Link to="/pune">Pune</Link> <br />
                <Link to="/chandigarh">Chandigarh</Link> <br />
                <Link to="/bangalore">Bangalore</Link> <br />
                <Link to="/kurukshetra">Kurukshetra</Link>
              </div>
            </div>
          </div>

          <Link to="/blog">Blog</Link>
          <Link to="/about">About Us</Link>

        </div>
      </div>

      {/* MARQUEE */}
      <div className="bg-gray-100 mt-2 py-2 px-3 sm:px-4 shadow mb-2">
        <marquee
          behavior="scroll"
          direction="left"
          scrollamount="10"
          className="text-xs sm:text-sm md:text-[15px] font-light font-serif text-gray-800"
        >
          ⚠️ By way of the present Notice, it is brought to the knowledge of the public at large that Care4LaborIndia's agreement with all its partners for sourcing was valid until 31st January 2025.

          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;

          Henceforth, all sourcing conducted through its partners shall be pursuant to fresh agreements executed between Care4LaborIndia and its partners.

          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;

          The general public wishing to avail services must ensure that any partner claiming authorization has executed a fresh agreement effective from 1st February 2025.

          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;

          Any candidate dealing with partners without a valid agreement with Magic Billion shall do so at their own risk, and Care4LaborIndia shall have no accountability or obligation toward such individuals for the year 2025–2026.
        </marquee>
      </div>

    </div>
  );
};

export default memo(Header);