import { memo } from 'react';
import { FaGlobe, FaFacebook, FaInstagram, FaYoutube, FaPhoneAlt,FaChevronUp } from "react-icons/fa";

const Footer = () => {
  
const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <footer className="bg-gray-900 text-gray-300 pt-10 sm:pt-12 md:pt-16 pb-6 sm:pb-8">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">

          {/* Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">

            {/* About */}
            <div>
              <h2 className="text-white text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
                Care4LaborIndia
              </h2>

              <p className="text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                Care4LaborIndia Pvt Ltd connects skilled Indian talent with
                global employers while ensuring transparent and ethical
                recruitment practices.
              </p>

              <div className="flex gap-3 sm:gap-4 text-lg sm:text-xl mt-3 sm:mt-4">
                <FaGlobe className="cursor-pointer hover:text-white transition"/>
                <FaFacebook className="cursor-pointer hover:text-white transition"/>
                <FaInstagram className="cursor-pointer hover:text-white transition"/>
                <FaYoutube className="cursor-pointer hover:text-white transition"/>
              </div>
            </div>

            {/* Menu */}
            <div>
              <h2 className="text-white text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Menu</h2>

              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li><a href="/" className="hover:text-white transition">Home</a></li>
                <li><a href="#" className="hover:text-white transition">Jobs</a></li>
                <li><a href="#" className="hover:text-white transition">Global Employers</a></li>
                <li><a href="#" className="hover:text-white transition">Partners</a></li>
                <li><a href="#" className="hover:text-white transition">Training Centers</a></li>
                <li><a href="#" className="hover:text-white transition">Blogs</a></li>
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h2 className="text-white text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Locations</h2>

              <p className="mb-3 sm:mb-4 text-sm sm:text-base">
                <span className="text-white font-semibold">Head Office</span><br/>
                Hyderabad, Telangana
              </p>

              <p className="mb-3 sm:mb-4 text-sm sm:text-base">
                <span className="text-white font-semibold">Branch Office</span><br/>
                Visakhapatnam, Andhra Pradesh
              </p>

              <p className="text-sm sm:text-base">
                <span className="text-white font-semibold">Training Centers</span><br/>
                Noida<br/>
                Chandigarh<br/>
                Bangalore<br/>
                Pune
              </p>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-white text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Contact</h2>

              <p className="mb-2 sm:mb-3 font-semibold text-sm sm:text-base">Program & Training Queries</p>

              <p className="flex items-center gap-2 mb-2 text-sm sm:text-base">
                <FaPhoneAlt className="text-blue-400"/>
                +91 9652820151
              </p>

              <p className="flex items-center gap-2 mb-3 sm:mb-4 text-sm sm:text-base">
                <FaPhoneAlt className="text-blue-400"/>
                +91 9642543871
              </p>

              <p className="mb-3 sm:mb-4 text-sm sm:text-base break-all">
                📧 info@care4laborindia.com
              </p>

              <p className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Grievance</p>

              <p className="flex items-center gap-2 text-sm sm:text-base">
                <FaPhoneAlt className="text-blue-400"/>
                +91 9000000000
              </p>

              <p className="text-sm sm:text-base break-all">
                📧 support@care4laborindia.com
              </p>

            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 sm:mt-10 md:mt-12 pt-4 sm:pt-6 flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center text-xs sm:text-sm">

            <p className="text-center md:text-left">
              © 2026 Care4LaborIndia Pvt Ltd. All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Refund Policy</a>
              <a href="#" className="hover:text-white transition">Terms & Conditions</a>
            </div>

          </div>

        </div>
{/* Back to Top Button */}
     <button
  onClick={scrollToTop}
  className="fixed bottom-8 left-8 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50"
>
  <FaChevronUp size={24} />
</button>
      </footer>
    </div>
  );
};

export default memo(Footer);