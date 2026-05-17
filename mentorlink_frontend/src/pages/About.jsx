import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>ABOUT <span className='text-gray-700 font-medium' >US</span> </p>
        </div>
        <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[360px]' src={assets.about_image} alt='' />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
            <p>MentorLink connects learners and professionals with experienced IT mentors across fields like software development, AI, cloud computing, cybersecurity, and more. Our goal is to make mentorship simple, accessible, and valuable for anyone looking to grow in their tech career.</p>
            <p>We believe learning is stronger through real-world guidance. MentorLink builds a community where mentors share experience, mentees gain confidence, and together they achieve success.</p>
            <b className='text-gray-800'>Our Vision</b>
            <p>Our vision is to empower future IT professionals through trusted mentorship and shared learning, creating a global network where knowledge and innovation grow hand in hand.</p>
          </div>
        </div>
        <div className='text-xl my-4'>
          <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>
        <div className='flex flex-col md:flex-row mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#2d6ca2] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
            <b>Efficiency:</b>
            <p>We make finding and connecting with the right mentor quick and seamless.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#2d6ca2] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
            <b>Convenience:</b>
            <p>Schedule sessions and access guidance anytime, anywhere with ease.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#2d6ca2] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
            <b>Personalization:</b>
            <p>Get mentorship tailored to your goals, interests, and career path.</p>
          </div>
        </div>

    </div>
  )
}

export default About