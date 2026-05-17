
import React from 'react'
import { Link } from 'react-router-dom'
import { mentorSpecialties } from '../assets/assets'

const SpecialityMenu = () => {
  return (
    <div className='flex flex-col items-center gap-4 py-16 text-gray-800 w-full' id='speciality'>
      <h1 className='text-3xl font-medium'>Find by Speciality</h1>
      <p className='sm:w-1/3 text-center text-gray-600'>
        Find mentors from different fields who can guide you to reach your goals.
      </p>

      {/* Scroll container */}
      <div className='flex gap-6 pt-5 w-full overflow-x-auto px-4'>
        {mentorSpecialties.map((item, index) => (
          <Link
            onClick={()=>scrollTo(0, 0)}
            key={index}
            to={`/mentors/${item.speciality.toLowerCase()}`}
            className="flex flex-col items-center min-w-[150px] sm:min-w-[180px] md:min-w-[220px] bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <img
              src={item.image}
              alt={item.speciality}
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain mb-4"
            />
            <p className="text-gray-700 font-medium text-sm sm:text-base md:text-lg text-center">
              {item.speciality}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SpecialityMenu
