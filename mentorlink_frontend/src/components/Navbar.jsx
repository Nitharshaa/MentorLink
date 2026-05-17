// import React, { useState } from 'react'
// import { assets } from '../assets/assets'
// import { NavLink, useNavigate } from 'react-router-dom'

// const Navbar = () => {
//     const navigate = useNavigate()

//     const [showMenu, setShowMenu] = useState(false)
//     const [token, setToken] =useState(true)

//     return (
//         <div
//             className="flex items-center justify-between text-5m px-6 py-4 mb-5 border-b border-b-gray-400 "
//             style={{ height: '60px' }}
//         >

//             <img
//                 onClick={()=>navigate('/')}
//                 src={assets.mentorlink_logo}
//                 alt="MentorLink Logo"
//                 className="w-44 cursor-pointer"
//             />

//             <ul className="hidden md:flex items-start gap-5 font-medium">

//                 <NavLink
//                     to="/"
//                     className="text-black no-underline hover:text-[#2d6ca2]"
//                 >
//                     <li className='py-1'>HOME</li>
//                     <hr className='border-none outline-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden' />
//                 </NavLink>

//                 <NavLink
//                     to="/mentors"
//                     className="text-black no-underline hover:text-[#2d6ca2]"
//                 >
//                     <li className='py-1'>ALL MENTORS</li>
//                     <hr className='border-none outline-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden' />

//                 </NavLink>

//                 <NavLink
//                     to="/about"
//                     className="text-black no-underline hover:text-[#2d6ca2]"
//                 >
//                     <li className='py-1'>ABOUT</li>
//                     <hr className='border-none outline-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden' />

//                 </NavLink>

//                 <NavLink
//                     to="/contact"
//                     className="text-black no-underline hover:text-[#2d6ca2]"
//                 >
//                     <li className='py-1'>CONTACT</li>
//                     <hr className='border-none outline-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden' />

//                 </NavLink>

//             </ul>


//             <div className='flex items-center gap-4'>
//                 {
//                     token 
//                     ? <div className='flex items-center gap-2 cursor-pointer group relative'>
//                         <img className='w-8 h-8 rounded-full' src={assets.profile_pic} alt=''/>
//                         <img className='w-2.5' src={assets.dropdown_icon} alt=''/>
//                         <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
//                             <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
//                                 <p onClick={()=>navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
//                                 <p onClick={()=>navigate('my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
//                                 <p onClick={()=>setToken(false)} className='hover:text-black cursor-pointer'>Logout</p>
//                             </div>
//                         </div>
                            


//                     </div>
//                     : <button onClick={() => navigate('/login')} className="px-4 py-2 bg-[#2d6ca2] text-white rounded-md font-semibold hover:bg-[#265a90] transition hidden md:block ">
//                     Create account
//                 </button>
//                 }
                
//             </div>
//         </div>
//     )
// }

// export default Navbar








// // import React, { useState } from 'react';
// // import { assets } from '../assets/assets';
// // import { NavLink, useNavigate } from 'react-router-dom';

// // const Navbar = () => {
// //   const navigate = useNavigate();

// //   const [showMenu, setShowMenu] = useState(false);
// //   const [token, setToken] = useState(true);

// //   return (
// //     <div
// //       className="flex items-center justify-between text-sm px-6 py-4 mb-5 border-b border-gray-400"
// //       style={{ height: '60px' }}
// //     >
// //       {/* Logo */}
// //       <img
// //         onClick={() => navigate('/')}
// //         src={assets.mentorlink_logo}
// //         alt="MentorLink Logo"
// //         className="w-44 cursor-pointer"
// //       />

// //       {/* Nav Links */}
// //       <ul className="hidden md:flex items-start gap-5 font-medium">
// //         <NavLink
// //           to="/"
// //           className="text-black no-underline hover:text-[#2d6ca2]"
// //         >
// //           <li className="py-1">HOME</li>
// //           <hr className="border-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden" />
// //         </NavLink>

// //         <NavLink
// //           to="/mentors"
// //           className="text-black no-underline hover:text-[#2d6ca2]"
// //         >
// //           <li className="py-1">ALL MENTORS</li>
// //           <hr className="border-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden" />
// //         </NavLink>

// //         <NavLink
// //           to="/about"
// //           className="text-black no-underline hover:text-[#2d6ca2]"
// //         >
// //           <li className="py-1">ABOUT</li>
// //           <hr className="border-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden" />
// //         </NavLink>

// //         <NavLink
// //           to="/contact"
// //           className="text-black no-underline hover:text-[#2d6ca2]"
// //         >
// //           <li className="py-1">CONTACT</li>
// //           <hr className="border-none h-0.5 bg-[#2d6ca2] w-3/5 m-auto hidden" />
// //         </NavLink>
// //       </ul>

// //       {/* Profile / Login */}
// //       <div className="flex items-center gap-4">
// //         {token ? (
// //           <div className="flex items-center gap-2 cursor-pointer group relative">
// //             <img
// //               className="w-8 h-8 rounded-full"
// //               src={assets.profile_pic}
// //               alt=""
// //             />
// //             <img className="w-2.5" src={assets.dropdown_icon} alt="" />
// //             <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
// //               <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
// //                 <p
// //                   onClick={() => navigate('/my-profile')}
// //                   className="hover:text-black cursor-pointer"
// //                 >
// //                   My Profile
// //                 </p>
// //                 <p
// //                   onClick={() => navigate('/my-appointments')}
// //                   className="hover:text-black cursor-pointer"
// //                 >
// //                   My Appointments
// //                 </p>
// //                 <p
// //                   onClick={() => setToken(false)}
// //                   className="hover:text-black cursor-pointer"
// //                 >
// //                   Logout
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         ) : (
// //           <button
// //             onClick={() => navigate('/login')}
// //             className="px-4 py-2 bg-[#2d6ca2] text-white rounded-md font-semibold hover:bg-[#265a90] transition hidden md:block"
// //           >
// //             Create account
// //           </button>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Navbar;








// import React, { useState } from 'react'
// import { assets } from '../assets/assets'
// import { NavLink, useNavigate } from 'react-router-dom'

// const Navbar = () => {
//   const navigate = useNavigate()
//   const [showMenu, setShowMenu] = useState(false)
//   const [token, setToken] = useState(true)

//   const links = [
//     { name: 'HOME', path: '/' },
//     { name: 'ALL MENTORS', path: '/mentors' },
//     { name: 'ABOUT', path: '/about' },
//     { name: 'CONTACT', path: '/contact' },
//   ]

//   return (
//     <nav className="bg-white shadow-lg sticky top-4 z-50 mx-4 rounded-2xl">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
//             <img src={assets.mentorlink_logo} alt="MentorLink Logo" className="w-44" />
//           </div>

//           {/* Desktop Links */}
//           <div className="hidden md:flex items-center space-x-6">
//             {links.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `relative font-medium text-gray-800 hover:text-blue-600 transition ${
//                     isActive ? 'text-blue-600' : ''
//                   }`
//                 }
//               >
//                 {link.name}
//                 <span
//                   className={`absolute left-0 -bottom-1 w-full h-0.5 bg-blue-600 rounded-full transition-all ${
//                     window.location.pathname === link.path ? 'block' : 'hidden'
//                   }`}
//                 />
                

//               </NavLink>
//             ))}
//           </div>

//           {/* Profile / Login */}
//           <div className="flex items-center gap-4">
//             {token ? (
//               <div className="relative group">
//                 <div className="flex items-center gap-2 cursor-pointer">
//                   <img
//                     className="w-8 h-8 rounded-full border-2 border-gray-300"
//                     src={assets.profile_pic}
//                     alt="Profile"
//                   />
//                   <img className="w-2.5" src={assets.dropdown_icon} alt="Dropdown" />
//                 </div>
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-3 opacity-0 group-hover:opacity-100 transition-opacity">
//                   <p
//                     onClick={() => navigate('/my-profile')}
//                     className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
//                   >
//                     My Profile
//                   </p>
//                   <p
//                     onClick={() => navigate('/my-appointments')}
//                     className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
//                   >
//                     My Appointments
//                   </p>
//                   <p
//                     onClick={() => setToken(false)}
//                     className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
//                   >
//                     Logout
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <button
//                 onClick={() => navigate('/login')}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition"
//               >
//                 Create Account
//               </button>
//             )}

//             {/* Mobile Hamburger */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setShowMenu(!showMenu)}
//                 className="text-gray-700 hover:text-blue-600 focus:outline-none"
//               >
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   {showMenu ? (
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M6 18L18 6M6 6l12 12"
//                     />
//                   ) : (
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M4 6h16M4 12h16M4 18h16"
//                     />
//                   )}
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {showMenu && (
//         <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-white shadow-md rounded-2xl mx-4">
//           {links.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               className="block px-3 py-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
//               onClick={() => setShowMenu(false)}
//             >
//               {link.name}
//             </NavLink>
//           ))}
//         </div>
//       )}
//     </nav>
//   )
// }

// export default Navbar






import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const [token, setToken] = useState(true)

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'ALL MENTORS', path: '/mentors' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-4 z-50 mx-4 rounded-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
            <img src={assets.mentorlink_logo} alt="MentorLink Logo" className="w-44" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative font-medium text-gray-800 hover:text-blue-600 transition ${
                    isActive ? 'text-blue-600' : ''
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-blue-600 rounded-full transition-all duration-300" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Profile / Login */}
          <div className="flex items-center gap-4">
            {token ? (
              <div className="relative group">
                <div className="flex items-center gap-2 cursor-pointer">
                  <img
                    className="w-8 h-8 rounded-full border-2 border-gray-300"
                    src={assets.profile_pic}
                    alt="Profile"
                  />
                  <img className="w-2.5" src={assets.dropdown_icon} alt="Dropdown" />
                </div>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p
                    onClick={() => navigate('/my-profile')}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
                  >
                    My Profile
                  </p>
                  <p
                    onClick={() => navigate('/my-appointments')}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
                  >
                    My Appointments
                  </p>
                  <p
                    onClick={() => setToken(false)}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer rounded-md"
                  >
                    Logout
                  </p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition"
              >
                Create Account
              </button>
            )}

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {showMenu ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-white shadow-md rounded-2xl mx-4">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
              onClick={() => setShowMenu(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
