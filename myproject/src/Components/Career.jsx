import { memo } from 'react';

const Career = () => {
  return (
    <div>
        <div className='relative'>
      <img src="https://magicbillion.in/wp-content/uploads/2024/03/bg3-1024x336.jpg" alt="" className='w-full h-[300px] ' />
      <div>
      <span className='absolute font-serif top-36 font-bold text-3xl text-white left-[530px]'>Work with Care4LaborIndia</span> <br />
   <p  className='absolute top-48 text-xl font-serif text-white  left-[300px]'> Unlock Your Potential: Join Our Team and Make a Difference! Apply Now and Be Part of Something Extraordinary</p>
       </div>
   
      </div>
    </div>
  );
};

export default memo(Career);