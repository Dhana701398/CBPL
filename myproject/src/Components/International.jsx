import { memo, useState } from "react";
import { FaLocationArrow, FaBriefcase, FaGraduationCap } from "react-icons/fa";


const International = () => {

  const [active, setactive] = useState("All Locations");
 const jobs = [
    {
      id:1,
      title:"Construction Foreman",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Construction-Foreman-scaled.jpg"
    },

    {
      id:2,
      title:"Excavator Operator (Trenching, Grading, And Foundation)",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Excavator-Operator-1-scaled.jpg"
    },

    {
      id:3,
      title:"Heavy Truck Driver (International Logistics)",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Truck-Driver-scaled.jpg"
    },

    {
      id:4,
      title:"Kindergarten Teacher Apprenticeship",
      location:"Germany",
      openings:"26 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/if-you-happy-you-know-it-clap-your-hands-shot-teacher-singing-with-her-preschool-children-1.jpg"
    },
      {
      id:5,
      title:"Concrete Pump Driver",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Concrete-Pump-Driver.jpg"
    },

    {
      id:6,
      title:"Iron Worker (Blacksmith)",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Iron-Worker-scaled.jpg"
    },
 

    {
      id:7,
      title:"Construction Carpenter",
      location:"Italy",
      openings:"3 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Construction-Carpenter.jpg"
    },
      {
      id:8,
      title:"Wind Turbine",
      location:"Italy",
      openings:"8 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Wind-Turbine-Role-Technical-Specialist-scaled.jpg"
    },
 
      {
      id:9,
      title:"Welder (Technical Specialist)",
      location:"Italy",
      openings:"5 Openings",
      qualification:"Diploma/10th+2",
      image:"https://magicbillion.in/wp-content/uploads/2025/10/Welder-Technical-Specialist.jpg"
    },


      {
      id:10,
      title:"Professional Electricians",
      location:"Germany",
      openings:"21 Openings",
      qualification:"ITI/Graduation/Diploma",
      image:"https://magicbillion.in/wp-content/uploads/2025/08/Electrician-Blog-Image.jpg"
    },
     {
      id:11,
      title:"Food Processing Workers (Apprenticeship)",
      location:"Germany",
      openings:"264 Openings",
      qualification:"12th/Graduation",
      image:"https://magicbillion.in/wp-content/uploads/2024/03/fp.jpg"
    },
     {
      id:12,
      title:"Construction Workerss",
      location:"Germany",
      openings:"40 Openings",
      qualification:"Diploma/ITI/12th (60% in maths)",
      image:"https://magicbillion.in/wp-content/uploads/2024/03/construction.jpg"
    },
     {
      id:13,
      title:"Mechatronics (Apprenticeship)",
      location:"Germany",
      openings:"62 Openings",
      qualification:"12th",
      image:"https://magicbillion.in/wp-content/uploads/2025/04/i-need-fix-this-young-man-using-screwdriver-look-inside-broken-cpu-computer-before-repairing-shop.jpg"
    },
     {
      id:14,
      title:"Nurses (Apprenticeship)",
      location:"Germany",
      openings:"126 Openings",
      qualification:"Graduation",
      image:"https://magicbillion.in/wp-content/uploads/2025/04/healthcare-workers-preventing-virus-quarantine-campaign-concept-cheerful-friendly-asian-female-physician-doctor-with-clipboard-daily-checkup-standing-white-ba.jpg"
    },
     {
      id:15,
      title:"Plumbers (Apprenticeship)",
      location:"Germany",
      openings:"62 Openings",
      qualification:"12th/10th+2 yr ITI",
      image:"https://magicbillion.in/wp-content/uploads/2024/07/Plumber-MB.jpg"
    },
     {
      id:16,
      title:"Electricians (Apprenticeship)",
      location:"Germany",
      openings:"20 Openings",
      qualification:"12th/10th+2 yr ITI",
      image:"https://magicbillion.in/wp-content/uploads/2025/04/indian-plumber-installing-water-equipment-meter-2023-11-27-05-17-24-utc.jpg"
    }


     
  ];
 

  return (

    <div className="px-4 sm:px-6 md:px-10 py-8 md:py-10" id="international">

  <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-center">
    International Jobs
  </h2>

  <p className="text-sm sm:text-base md:text-lg font-serif text-center mt-4 leading-relaxed">
    Start your adventure with our global job listings, where every opportunity invites you to explore new paths <br className="hidden md:block"/>
    and shape your career story. Over 200 of our candidates who seized this opportunity are presently working <br className="hidden md:block"/>
    abroad, while over 300 others are currently undergoing training.
  </p>

  {/* FILTER BUTTONS */}
  <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 font-serif">

    <button
      onClick={()=>setactive("All Locations")}
      className={`border px-3 sm:px-4 py-1.5 sm:py-2 rounded text-sm sm:text-base ${active==="All Locations" && "bg-blue-800 text-white"}`}
    >
      ALL LOCATIONS
    </button>

    <button
      onClick={()=>setactive("Italy")}
      className={`border px-3 sm:px-4 py-1.5 sm:py-2 rounded text-sm sm:text-base ${active==="Italy" && "bg-blue-800 text-white"}`}
    >
      Italy
    </button>

    <button
      onClick={()=>setactive("Germany")}
      className={`border px-3 sm:px-4 py-1.5 sm:py-2 rounded text-sm sm:text-base ${active==="Germany" && "bg-blue-800 text-white"}`}
    >
      Germany
    </button>

  </div>

  {/* JOB CARDS */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mt-8">

    {
      jobs.filter((job)=> active==="All Locations" || job.location===active).map((job)=>(
        
        <div key={job.id} className="bg-blue-100 p-4 sm:p-5 md:p-6 rounded-lg flex flex-col sm:flex-row gap-4 font-serif relative">

          <img
            src={job.image}
            alt=""
            className="w-full sm:w-40 h-40 sm:h-32 object-cover rounded-lg"
          />

          <div className="flex flex-col flex-1">

            <h2 className="text-base sm:text-lg md:text-xl font-semibold">
              {job.title}
            </h2>

            <p className="flex items-center gap-2 text-sm sm:text-base mt-1">
              <FaLocationArrow /> {job.location}
            </p>

            <p className="flex items-center gap-2 py-1 text-sm sm:text-base">
              <FaBriefcase /> {job.openings}
            </p>

            <p className="flex items-center gap-2 text-sm sm:text-base">
              <FaGraduationCap /> {job.qualification}
            </p>

            {/* APPLY BUTTON FIX */}
            <button className="bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-lg hover:bg-blue-900 mt-4 sm:mt-6 self-start sm:self-auto sm:absolute sm:right-6 sm:bottom-6">
              APPLY
            </button>

          </div>

        </div>

      ))
    }

  </div>

</div>
  );
};

export default memo(International);