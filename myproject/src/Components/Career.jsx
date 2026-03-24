import { memo } from "react";

const Career = () => {

const photos = [
{
id:1,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Manager-RM.jpg",
title:"Manager – Relationship Management",
place:"Noida , Graduation, 1 Opening"
},

{
id:2,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Intern-Client-success.jpg",
title:"Intern – Client Success",
place:"Noida , Graduation, 1 Opening"
},

{
id:3,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Performance-Marketing-Manager.jpg",
title:"Manager – Performance Marketing",
place:"Noida , Graduation, 1 Opening"
},

{
id:4,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Executive-Sales.jpg",
title:"Executive – Inside Sales",
place:"Noida , Graduation, 1 Opening"
},

{
id:5,
image:"https://magicbillion.in/wp-content/uploads/2025/07/AM-B2B-Sales.jpg",
title:"Senior Executive / Assistant Manager – B2B Sales",
place:"Noida , Graduation, 1 Opening"
},

{
id:6,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Sr-executive-Quality-check.jpg",
title:"Senior Executive – Quality Check",
place:"Noida , Graduation, 1 Opening"
},

{
id:7,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Executive-Sales.jpg",
title:"Assistant Manager – Key Client Accounts",
place:"Noida , Graduation, 1 Opening"
},

{
id:8,
image:"https://magicbillion.in/wp-content/uploads/2025/07/AM-B2B-Sales.jpg",
title:"Intern – Inside Sales",
place:"Noida , Graduation, 1 Opening"
},

{
id:9,
image:"https://magicbillion.in/wp-content/uploads/2025/07/Executive-RM.jpg",
title:"Executive – Relationship Management",
place:"Noida , Graduation, 1 Opening"
}
];

return (
<div>

<div className="relative mt-5" id="career">

<img
src="https://magicbillion.in/wp-content/uploads/2024/03/bg3-1024x336.jpg"
alt=""
className="w-full h-[180px] sm:h-[240px] md:h-[300px] object-cover"
/>

<div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

<span className="font-serif font-bold text-lg sm:text-2xl md:text-4xl text-white">
Work with Care4LaborIndia
</span>

<p className="text-xs sm:text-sm md:text-lg font-serif text-white mt-2 sm:mt-3 max-w-xs sm:max-w-md md:max-w-2xl">
Unlock Your Potential: Join Our Team and Make a Difference!Apply Now and Be Part of Something Extraordinary.
</p>

</div>

</div>



<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 mt-10 sm:mt-12 md:mt-16 px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-10">

{photos.map((photo)=>(

<div key={photo.id} className="bg-white rounded-xl shadow-md overflow-hidden">

<img
src={photo.image}
alt=""
className="w-full h-[180px] sm:h-[200px] object-cover"
/>

<div className="p-4">

<h2 className="text-base sm:text-lg md:text-xl font-semibold font-serif">
{photo.title}
</h2>

<p className="text-gray-600 text-sm sm:text-base md:text-lg font-serif mt-1">
{photo.place}
</p>

<button className="mt-4 bg-blue-700 text-white px-4 sm:px-5 py-2 mx-auto block md:ml-36 rounded hover:bg-blue-800">
Apply
</button>

</div>

</div>

))}

</div>
</div>
);
};

export default memo(Career);