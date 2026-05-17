

import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <section className="bg-[#2d6ca2] text-white flex flex-col md:flex-row items-start justify-between px-6 md:px-10 lg:px-20 overflow-hidden rounded-lg py-10 md:py-16">

      {/* Left Section */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
          Book Appointment <br /> With Trusted Mentors
        </h1>

        <div className="flex flex-col gap-2">
          <img src={assets.group_profiles} alt="Group Profiles" className="w-20 md:w-24" /> {/* smaller */}
          <p className="text-sm md:text-base text-gray-100 max-w-md leading-relaxed">
            Bridging the gap between ambition and success by linking you with mentors
            who nurture your skills and expand your horizons.
          </p>
        </div>

        <a
          href="#speciality"
          className="flex items-center gap-2 bg-white text-[#2d6ca2] font-medium px-5 py-2 rounded-full mt-2 hover:bg-gray-100 transition-all"
        >
          Book Appointment
          <img src={assets.arrow_icon} alt="Arrow Icon" className="w-4 h-4" />
        </a>
      </div>

      {/* Right Section */}
      <div className="md:w-1/2 relative flex justify-center md:justify-end items-end">
        <img
          src={assets.header_img}
          alt="Mentors"
          className="w-full h-auto object-contain md:max-w-none"
        />
      </div>
    </section>
  )
}

export default Header







