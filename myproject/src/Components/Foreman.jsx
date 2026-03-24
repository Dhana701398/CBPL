import { memo } from 'react';

const Foreman = () => {
  return (
    <div>

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white py-16 sm:py-20 md:py-28 text-center px-4 sm:px-6">
  <h1 className="text-xl sm:text-3xl md:text-5xl font-bold leading-snug">
    Construction Foreman
  </h1>
</div>

      {/* JOB DESCRIPTION */}
     <div className="bg-white px-4 sm:px-6 md:px-16 text-sm sm:text-base md:text-lg font-serif pt-6 sm:pt-8 md:pt-12 max-w-6xl mx-auto">
        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-blue-700 mb-3 sm:mb-4">
          Job Description
        </h2>

        <h1 className="text-gray-700 font-bold mb-3 sm:mb-4 text-base sm:text-lg md:text-xl leading-snug">
          Job Overview – Construction Foreman Jobs in Italy (Abroad)
        </h1>

        <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
          Construction Foreman Jobs in Italy offer experienced professionals the opportunity to work on international construction projects with reputed employers.
        </p>

        <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
          Imagine stepping into a leadership role on Italy’s premier infrastructure projects—acting as the vital link between high-level site management and skilled teams.
        </p>

        <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
          This is a High-Status Technical Migration opportunity designed for experienced leaders to grow professionally in Europe.
        </p>

      </div>

      {/* MAIN SECTION (FIXED GRID) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 shadow p-4 sm:p-6 md:p-9 font-serif mb-6 sm:mb-8 md:mb-10 rounded">

        {/* LEFT SIDE */}
        <div>

          {/* Title */}
          <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
            <span className="text-blue-700 text-lg sm:text-xl">✔</span>
            Eligibility Criteria
          </h2>

          {/* Education */}
          <h3 className="text-lg sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
            Educational Qualifications:
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 text-sm sm:text-base space-y-2 mb-4 sm:mb-6">
            <li>A High School Diploma (12 years of schooling).</li>
            <li>
              <b>Mandatory:</b> Technical Diploma in Civil Engineering or a related construction trade certification.
            </li>
          </ul>

          {/* Experience */}
          <h3 className="text-lg sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">Experience:</h3>

          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 text-sm sm:text-base space-y-2 mb-4 sm:mb-6">
            <li>
              <b>Minimum 5 years</b> of practical experience in construction, with at least 2 years in a supervisory or foreman capacity.
            </li>
            <li>
              <b>Staff Coordination:</b> Proven ability to organize daily tasks, assign duties, and supervise team compliance with deadlines.
            </li>
            <li>
              <b>Drawing Interpretation:</b> Expert-level proficiency in reading executive drawings, carpentry layouts, and technical detail schematics.
            </li>
            <li>
              <b>Operational Planning:</b> Skilled in deciding operational phases, managing resource availability, and organizing workspaces.
            </li>
            <li>
              <b>Quality Control:</b> Deep experience in checking measurements, alignments, elevations, and correct installation.
            </li>
          </ul>

          {/* Other */}
          <h3 className="text-lg sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
            Other Requirements:
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 text-sm sm:text-base space-y-2 mb-4 sm:mb-6">
            <li><b>Age:</b> 25–45 years.</li>
            <li><b>Gender:</b> Male.</li>
            <li>
              <b>Language:</b> Functional English (Mandatory) and readiness for Italian training.
            </li>
            <li>
              <b>Technical Proof:</b> A video demonstrating leadership or quality check.
            </li>
          </ul>

          {/* Skills */}
          <h3 className="text-lg sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
            Desirable Additional Skills:
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 text-sm sm:text-base space-y-2 mb-6 sm:mb-8">
            <li>Knowledge of Italian/European safety regulations.</li>
            <li>Strong reporting skills.</li>
            <li>On-site problem solving ability.</li>
          </ul>

          {/* Benefits */}
          <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2 mb-2 sm:mb-3">
            ⚙ Benefits
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 text-sm sm:text-base space-y-2">
            <li><b>Starting Salary:</b> €2,300 per month (Gross).</li>
            <li><b>Additional Pay:</b> Overtime compensation.</li>
            <li><b>Travel Allowance:</b> Flight included.</li>
            <li><b>Professional Authority:</b> Leadership role.</li>
          </ul>

        </div>

        {/* RIGHT FORM */}
        <div className="bg-gray-50 p-4 sm:p-5 md:p-6 rounded-xl shadow h-fit max-w-full md:max-w-md md:sticky md:top-20 ml-auto">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

            <div>
              <label className="text-xs sm:text-sm">
                Name <span className="text-red-500">*</span>
              </label>
              <input className="border w-full p-2 rounded mt-1 text-sm" placeholder="Name" />
            </div>

            <div>
              <label className="text-xs sm:text-sm">
                Phone No. <span className="text-red-500">*</span>
              </label>
              <input className="border w-full p-2 rounded mt-1 text-sm" />
            </div>

            <div>
              <label className="text-xs sm:text-sm">
                Email <span className="text-red-500">*</span>
              </label>
              <input className="border w-full p-2 rounded mt-1 text-sm" placeholder="Email" />
            </div>

            <div>
              <label className="text-xs sm:text-sm">
                Current Age <span className="text-red-500">*</span>
              </label>
              <input className="border w-full p-2 rounded mt-1 text-sm" />
            </div>

          </div>

          {/* Job */}
          <div className="mt-3 sm:mt-4">
            <label className="text-xs sm:text-sm">Job Applying For?</label>
            <input
              className="border w-full p-2 rounded mt-1 bg-gray-100 text-sm"
              value="Construction Foreman"
              readOnly
            />
          </div>

          {/* Qualification */}
          <div className="mt-3 sm:mt-4">
            <label className="text-xs sm:text-sm">
              Highest Education Qualification <span className="text-red-500">*</span>
            </label>
            <select className="border w-full p-2 rounded mt-1 text-sm">
              <option>Select your highest qualification</option>
            </select>
          </div>

          {/* English */}
          <div className="mt-3 sm:mt-4">
            <p className="text-xs sm:text-sm">
              What is your level of proficiency in English? *
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 mt-2 text-xs sm:text-sm">
              <label><input type="radio" name="eng" /> Conversational</label>
              <label><input type="radio" name="eng" /> Written</label>
              <label><input type="radio" name="eng" /> Fluent</label>
            </div>
          </div>

          {/* Training */}
          <div className="mt-3 sm:mt-4">
            <p className="text-xs sm:text-sm">
              Italian training required? *
            </p>
            <div className="flex gap-3 sm:gap-4 mt-2 text-xs sm:text-sm">
              <label><input type="radio" name="train" /> Yes</label>
              <label><input type="radio" name="train" /> No</label>
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
            <input className="border p-2 rounded text-sm" placeholder="City" />
            <input className="border p-2 rounded text-sm" placeholder="State" />
          </div>

          <input
            className="border w-full p-2 rounded mt-3 sm:mt-4 text-sm"
            placeholder="Pin Code"
          />

          {/* File */}
          <div className="mt-3 sm:mt-4">
            <label className="text-xs sm:text-sm">
              Upload CV <span className="text-red-500">*</span>
            </label>
            <input type="file" className="mt-2 text-sm" />
          </div>

          {/* Checkbox */}
          <div className="mt-3 sm:mt-4 text-xs sm:text-sm">
            <label className="flex gap-2">
              <input type="checkbox" />
              I agree to receive phone and email communication from Magic Billion.
            </label>
          </div>

          {/* Button */}
          <button className="w-full bg-blue-900 text-white py-2 mt-4 sm:mt-6 rounded-md hover:bg-blue-800 text-sm sm:text-base">
            SUBMIT
          </button>

        </div>

      </div>


<div className="bg-blue-50 py-10 sm:py-12 md:py-14 px-4 sm:px-6">

<h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-center mb-6 sm:mb-8 md:mb-10">
  Our Globally <span className="text-blue-500">Placed Candidates</span>
</h2>

<div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">

  {[
    {
      name: "Ankit",
      role: "Hospitality",
      img: "https://randomuser.me/api/portraits/men/11.jpg"
    },
    {
      name: "Ankush Kankar",
      role: "FT-Mechatronics",
      img: "https://randomuser.me/api/portraits/men/12.jpg"
    },
    {
      name: "Chaithanya",
      role: "J1 Poultry",
      img: "https://randomuser.me/api/portraits/men/13.jpg"
    },
    {
      name: "Chetan",
      role: "FT-Electronics",
      img: "https://randomuser.me/api/portraits/men/14.jpg"
    },
    {
      name: "Deepak",
      role: "Food Processing",
      img: "https://randomuser.me/api/portraits/men/15.jpg"
    },
    {
      name: "Gaurav",
      role: "Hospitality",
      img: "https://randomuser.me/api/portraits/men/16.jpg"
    }
  ].map((user, i) => (
    <div key={i} className="text-center bg-white p-3 sm:p-4 rounded-xl shadow w-36 sm:w-40 md:w-44">

      <img
        src={user.img}
        alt={user.name}
        className="w-16 sm:w-18 md:w-20 h-16 sm:h-18 md:h-20 mx-auto rounded-full object-cover mb-2 sm:mb-3"
      />

      <p className="font-semibold text-sm sm:text-base">{user.name}</p>
      <p className="text-xs sm:text-sm text-gray-500">{user.role}</p>

    </div>
  ))}

</div>

</div>

     <div className="bg-cover bg-center mb-10 py-8 sm:py-10 md:py-12 px-4 sm:px-6"
style={{ backgroundImage: "url('https://magicbillion.in/wp-content/uploads/2024/03/testi-bg-1-1024x626.jpg')" }}>

<h2 className='text-xl sm:text-2xl md:text-4xl font-serif font-semibold text-center'>
What <span className='text-blue-600'> Global Employers</span> <br />
Say About Us
</h2>

<div className="flex flex-col md:flex-row justify-center items-center gap-6 sm:gap-8 md:gap-10 px-2 sm:px-6 md:px-10 py-6 sm:py-8 max-w-7xl mx-auto">

  <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[420px] md:w-[520px] cursor-grab">
    <div className="bg-white p-4 sm:p-5 rounded-lg">
      <p className="text-sm sm:text-base md:text-lg font-serif">
        "Care4LaborIndia have consistently provided us with highly skilled and
        dedicated candidates from India, helping us build a strong diverse team.
        Their professionalism and dedication make them a trusted partner in
        building our team."
      </p>
    </div>

    <div className="flex gap-3 mt-6 sm:mt-8 items-center">
      <img
        src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.06-AM.jpeg"
        className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover"
      />
      <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
        Konstantin <br />
        <span className="text-xs sm:text-sm md:text-[16px] font-light">
          Owner of Emil Steidle
        </span>
      </p>
    </div>
  </div>

  <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[420px] md:w-[520px] cursor-grab">
    <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg">
      <p className="text-sm sm:text-base md:text-lg font-serif">
        "Care4LaborIndia flexible approach while sourcing candidates has been
        top-notch, and their ongoing support throughout the process makes them a
        trusted ally in our hiring efforts."
      </p>
    </div>

    <div className="flex gap-3 mt-6 sm:mt-8 items-center">
      <img
        src="https://b3975218.smushcdn.com/3975218/wp-content/uploads/2024/11/WhatsApp-Image-2024-11-06-at-10.58.05-AM.jpeg"
        className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover"
      />
      <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
        Paul <br />
        <span className="text-xs sm:text-sm md:text-[16px] font-light">
          Co-Founder of Timeless Group
        </span>
      </p>
    </div>
  </div>

  <div className="bg-blue-100 p-5 sm:p-6 md:p-8 rounded-lg w-full sm:w-[420px] md:w-[520px] cursor-grab">
    <div className="bg-white p-4 sm:p-5 rounded-lg">
      <p className="text-sm sm:text-base md:text-lg font-serif">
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
        className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover"
      />
      <p className="text-sm sm:text-base md:text-lg font-serif font-semibold">
        Emil M. <br />
        <span className="text-xs sm:text-sm md:text-[16px] font-light">
        Deputy General Manager at a Romanian <br />
        Machinery Company
        </span>
      </p>
    </div>
  </div>

</div>

<button className='text-sm sm:text-base bg-blue-700 mx-auto block text-white px-4 sm:px-5 py-2 sm:py-3 rounded-sm'>
LEARN MORE
</button>

</div>
    </div>
  );
};

export default memo(Foreman);