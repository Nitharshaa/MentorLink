// import React, { useContext } from 'react'
// import { AdminContext } from '../context/AdminContext'
// import { NavLink } from 'react-router-dom'
// import { assets } from '../assets/assets'

// const Sidebar = () => {

//   const {aToken} = useContext(AdminContext)


//   return (
//     <div>
//       {
//         aToken && <ul>
//           <NavLink to={'/admin-dashboard'}>
//             <img src={assets.home_icon} alt='' />
//             <p>Dashboard</p>
//           </NavLink>
//           <NavLink to={'/all-appointments'}>
//             <img src={assets.appointment_icon} alt='' />
//             <p>Appointments</p>
//           </NavLink>
//           <NavLink to={'/add-mentor'}>
//             <img src={assets.add_icon} alt='' />
//             <p>Add Mentor</p>
//           </NavLink>
//           <NavLink to={'/mentors-list'}>
//             <img src={assets.people_icon} alt='' />
//             <p>Mentors List</p>
//           </NavLink>
//         </ul>
//       }
//     </div>
//   )
// }

// export default Sidebar




import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets';

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);

  if (!aToken) return null;

  return (
    <div className="w-64 h-screen bg-gray-400 text-white flex flex-col p-5 shadow-lg">
      {/* <h2 className="text-2xl font-semibold text-center mb-8 tracking-wide">Admin Panel</h2> */}

      <ul className="flex flex-col gap-4">
        <NavLink
          to="/admin-dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
              isActive ? 'bg-gray-700' : 'hover:bg-blue-200'
            }`
          }
        >
          <img src={assets.home_icon} alt="Dashboard" className="w-5 h-5" />
          <p className="font-medium">Dashboard</p>
        </NavLink>

        <NavLink
          to="/all-appointments"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
              isActive ? 'bg-gray-700' : 'hover:bg-blue-200'
            }`
          }
        >
          <img src={assets.appointment_icon} alt="Appointments" className="w-5 h-5" />
          <p className="font-medium">Appointments</p>
        </NavLink>

        <NavLink
          to="/add-mentor"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
              isActive ? 'bg-gray-700' : 'hover:bg-blue-200'
            }`
          }
        >
          <img src={assets.add_icon} alt="Add Mentor" className="w-5 h-5" />
          <p className="font-medium">Add Mentor</p>
        </NavLink>

        <NavLink
          to="/mentors-list"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
              isActive ? 'bg-gray-700' : 'hover:bg-blue-200'
            }`
          }
        >
          <img src={assets.people_icon} alt="Mentors List" className="w-5 h-5" />
          <p className="font-medium">Mentors List</p>
        </NavLink>
      </ul>
    </div>
  );
};

export default Sidebar;
