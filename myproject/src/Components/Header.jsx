import { memo } from "react";
import d1 from "../assets/d1.png";

const Header = () => {
  return (
    <div>

      <div className="flex justify-between items-center px-10  ">

      
        <img src={d1} alt="logo" className="w-28 object-contain  h-28 text-5xl" />
      
       
        <div className="flex items-center gap-4 font-medium">

          <a href="#" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            Home
          </a>

          
          <div className="relative group px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            <a href="#" className="flex items-center gap-1">
              Jobs
              <span className="text-sm">▾</span>
            </a>

            <div className="absolute left-0 top-full w-44 z-50
                            bg-white text-black
                            rounded-md shadow-lg border
                            hidden group-hover:block">

              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">
                International Jobs
              </a>

              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">
               Career
              </a>
            </div>
          </div>

          <a href="#" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            Global Employers
          </a>

          <a href="#" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            Govt/Non-Govt Partners
          </a>

         
          <div className="relative group">
            <a href="#" className="flex items-center gap-1 px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
              Training Centers
              <span className="text-sm">▾</span>
            </a>

            <div className="absolute left-0 top-full w-56 z-50
                            bg-white text-black
                            rounded-md shadow-lg border
                            hidden group-hover:block">

              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Noida Training Center</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Pune Training Center</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Chandigarh Training Center</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Bangalore Training Center</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Kurukshetra Training Center</a>

            </div>
          </div>

          <a href="#" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            Blog
          </a>

          <a href="#" className="px-3 py-2 hover:bg-blue-600 hover:text-white rounded-md transition">
            About Us
          </a>

        
          <span className="text-sm">Technology Partner</span>

         
          <div className="relative flex items-center">
            <div className="relative bg-blue-500 text-white px-6 py-1.5 text-sm font-semibold rounded-full shadow-md">
              Salesforce

          
              <div className="absolute -top-2 left-3 w-5 h-5 bg-blue-500 rounded-full"></div>
              <div className="absolute -top-3 right-4 w-4 h-4 bg-blue-500 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>

    
      <div className="bg-gray-100 mt-2 py-2 px-4">
        <marquee
          behavior="scroll"
          direction="left"
          scrollamount="5"
          className="text-[15px] font-light font-serif text-gray-800"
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