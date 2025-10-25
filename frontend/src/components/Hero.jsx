import React from 'react'

import { NavLink } from 'react-router-dom';
import { MdOutlineLocalOffer } from 'react-icons/md';
import bgImage from '../assets/bgecom.png';
import { FaStar } from 'react-icons/fa';
const Hero = () => {
  return (
    <section  className='relative bg-hero bg-cover bg-center bg-no-repeat h-screen w-full    '   style={{ backgroundImage: `url(${bgImage})` }}>
      <div className='relative top-32 xs:top-52 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='text-4xl sm:text-5xl font-bold capitalize max-w-[37rem] leading-tight'>Digital Shopping Hub Junction</h1> 
        <p className='text-gray-150 text-base font-normal mt-6 max-w-[33rem]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellendus, velit. Temporibus eveniet, praesentium sed a aliquid rerum harum amet corporis ut nihil cumque ad possimus repellendus doloremque, pariatur dolorem accusantium eaque. Recusandae, libero.</p>
        <div className='flex items-center gap-x-4 mt-6'>
          <div className='flex text-black-100 text-2xl'>
            <FaStar />
              <FaStar />
                <FaStar />
                <FaStar />
          

          </div>
          <div className='text-base sm:text-xl font-bold gap-1'> 176k
            <span className='text-base font-normal ml-2 sm:text-xl'>Excellent Reviews</span>
          </div>
        </div>
        <div className='max-xs:flex-col flex gap-x-4 gap-y-2 mt-6'>
          <NavLink to={''} className={"bg-gray-800 text-white rounded-full px-4 py-2 hover:bg-gray-700 flex items-center justify-center" }>Shop now</NavLink>
          <NavLink to={''} className={"bg-gray-800 text-white rounded-full px-4 py-2 hover:bg-gray-700 flex center gap-x-2 items-center justify-center"  }><MdOutlineLocalOffer /> Offers</NavLink>
        </div>
      </div>
    </section>
  )
}

export default Hero