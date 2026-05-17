import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-0 mt-0 text-sm'>
            
            {/* .............Left Section............ */}
            <div>
                {/* <img 
                    className='w-40 h-auto block' 
                    src={assets.mentorlink_logo} 
                    alt='MentorLink Logo' 
                /> */}
                <p>MentorLink connects you with trusted mentors who guide your growth, enhance<br/> your skills, provide expert advice, and support you in achieving your personal,<br/> academic, and professional goals. Our platform empowers you to explore new opportunities, gain insights from experienced professionals, and make informed <br/>decisions for your future. </p>
            </div>

            {/* .............Center Section............ */}
            <div>
                <p className='font-semibold mb-2'>COMPANY</p>
                <ul className='space-y-1'>
                    <li className='hover:text-gray-700 cursor-pointer'>Home</li>
                    <li className='hover:text-gray-700 cursor-pointer'>About us</li>
                    <li className='hover:text-gray-700 cursor-pointer'>Contact us</li>
                    <li className='hover:text-gray-700 cursor-pointer'>Privacy policy</li>
                </ul>
            </div>

            {/* .............Right Section............ */}
            <div>
                <p className='font-semibold mb-2'>GET IN TOUCH</p>
                <ul className='space-y-1'>
                    <li>+94 77 123 4567</li>
                    <li>mentorlink@gmail.com</li>
                </ul>
            </div>
        </div>

        {/* .........Copyright Text.......... */}
        <div className='mt-8 text-center text-gray-500 text-sm'>
            <hr className='mb-2' />
            &copy; 2025 MentorLink. All Rights Reserved.
        </div>
    </div>
  )
}

export default Footer 