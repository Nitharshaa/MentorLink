// import React, { useContext } from 'react'
// import { AdminContext } from '../context/AdminContext'
// import {assets} from '../assets/assets'

// const Navbar = () => {

//     const {aToken,setAToken} = useContext(AdminContext)

//     const logout = () => {
//         aToken && setAToken('')
//         aToken && localStorage.removeItem('aToken')
//     }


//   return (
//     <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
//         <div className='flex items-center gap-2 text-xs'>
//             <img className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt=''/>
//             <p className='border px-2.5 py-0.5 rounded-ful border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'Mentor'}</p>
//         </div>
//         <button onClick={logout} className='bg-[#3d639b] text-white text-sm px-10 py-2 rounded-full'>Logout</button>
//     </div>
//   )
// }

// export default Navbar






// import React, { useContext } from 'react';
// import { AdminContext } from '../context/AdminContext';
// import { assets } from '../assets/assets';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate } from 'react-router-dom';


// const Navbar = () => {
//   const { aToken, setAToken } = useContext(AdminContext)

//   const navigate = useNavigate()

//   const logout = () => {
//     navigate('/')
//     if (aToken) {
//       localStorage.removeItem('aToken');
//       setAToken('');
//       toast.success('Logged out successfully!');
//     } else {
//       toast.info('You are not logged in.');
//     }
//   };

//   return (
//     <div className="flex justify-between h-15 items-center px-6 sm:px-12 py-3 bg-white shadow-md border-b border-gray-200">
//       {/* Left section: logo + role */}
//       <div className="flex items-center gap-3 text-sm sm:text-base">
//         <img
//           className="w-36 sm:w-44 cursor-pointer object-contain"
//           src={assets.admin_logo}
//           alt="Admin Logo"
//         />
//         <p className="px-3 py-1 rounded-full border border-gray-400 text-gray-700 font-medium bg-gray-50">
//           {aToken ? 'Admin' : 'Mentor'}
//         </p>
//       </div>

//       {/* Right section: logout button */}
//       {aToken && (
//         <button
//           onClick={logout}
//           className="bg-[#3d639b] hover:bg-[#2e4c7a] text-white font-semibold text-sm sm:text-base px-6 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
//         >
//           Logout
//         </button>
//       )}
//     </div>
//   );
// };

// export default Navbar;



import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { assets } from '../assets/assets';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const navigate = useNavigate();

  const logout = () => {
    if (aToken) {
      // Remove token and reset context first
      localStorage.removeItem('aToken');
      setAToken(null);
      toast.success('Logged out successfully!');
      // Navigate after clearing token
      navigate('/');
    } else {
      toast.info('You are not logged in.');
    }
  };

  return (
    <div className="flex justify-between items-center h-16 px-6 sm:px-12 py-3 bg-white shadow-md border-b border-gray-200">
      {/* Left section: logo + role */}
      <div className="flex items-center gap-3 text-sm sm:text-base">
        <img
          className="w-36 sm:w-44 cursor-pointer object-contain"
          src={assets.admin_logo}
          alt="Admin Logo"
          onClick={() => navigate('/admin-dashboard')}
        />
        {aToken && (
          <p className="px-3 py-1 rounded-full border border-gray-400 text-gray-700 font-medium bg-gray-50">
            Admin
          </p>
        )}
      </div>

      {/* Right section: logout button */}
      {aToken && (
        <button
          onClick={logout}
          className="bg-[#3d639b] hover:bg-[#2e4c7a] text-white font-semibold text-sm sm:text-base px-6 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
        >
          Logout
        </button>
      )}
    </div>
  );
};

export default Navbar;





