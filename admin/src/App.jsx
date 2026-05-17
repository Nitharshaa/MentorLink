// import React from 'react'
// import Login from './pages/Login'

// const App = () => {
//   return (
//     <div>
//       <Login />
//     </div>
//   )
// }

// export default App


// import React, { useContext } from 'react';
// import Login from './pages/Login'; // Capital 'L', matches file
// // import { ToastContainer, toast } from 'react-toastify';
// // import 'react-toastify/dist/ReactToastify.css';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// // import { AppContext } from './context/AppContext';
// import { AdminContext } from './context/AdminContext';



// const App = () => {

//   const {aToken} = useContext(AdminContext)

//   return aToken ? (
//     <div className="min-h-screen flex items-center justify-center">
      
//       <ToastContainer />
//     </div>
//   ) : (
//     <>
//      <Login />
//       <ToastContainer />
//     </>
//   )
// };

// export default App;




// import React, { useContext } from 'react';
// import Login from './pages/Login';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { AdminContext } from './context/AdminContext';
// import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';
// import { Route, Routes } from 'react-router-dom';
// import Dashboard from './pages/Admin/Dashboard';
// import AllAppointments from './pages/Admin/AllAppointments';
// import AddMentor from './pages/Admin/AddMentor';
// import MentorsList from './pages/Admin/MentorsList';

// const App = () => {
//   const { aToken, setAToken } = useContext(AdminContext);

//   // Logout handler
//   const logoutHandler = () => {
//     localStorage.removeItem('aToken'); // delete token
//     setAToken(null);                   // reset context
//   };

//   return (
//     <>
//     <Navbar />
//     <div className='flex items-start'>
//       <Sidebar />
//       <Routes>
//         <Route path='/' element={<></>} />
//         <Route path='/admin-dashboard' element={<Dashboard />} />
//         <Route path='/all-appointments' element={<AllAppointments />} />
//         <Route path='/add-mentor' element={<AddMentor />} />
//         <Route path='/mentors-list' element={<MentorsList />} />
        
//       </Routes>
//     </div>
//       {aToken ? (
//         <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//           <p className="text-xl font-semibold">You are logged in!</p>
//           <button
//             onClick={logoutHandler}
//             className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700"
//           >
//             Logout
//           </button>
//         </div>
//       ) : (
//         <Login />
//       )}

//       {/* ToastContainer only once */}
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         hideProgressBar={false}
//         pauseOnHover
//         draggable
//         theme="colored"
//       />
      
//     </>
//   );
// };

// export default App;





// import React, { useContext } from 'react';
// import Login from './pages/Login';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { AdminContext } from './context/AdminContext';
// import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';

// const App = () => {
//   const { aToken, setAToken } = useContext(AdminContext);

//   // Logout handler
//   const logoutHandler = () => {
//     localStorage.removeItem('aToken'); // remove token from localStorage
//     setAToken(null); // reset token in context
//   };

//   return (
//     <>
//       {aToken ? (
//         // ====== When Logged In ======
//         <>
//           <Navbar />
//           <div className="flex min-h-screen">
//             {/* Sidebar */}
//             <Sidebar />

//             {/* Main Dashboard Content */}
//             <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
//               <h1 className="text-2xl font-semibold text-gray-800">
//                 Welcome to the Dashboard Panel
//               </h1>
//               <p className="text-lg text-gray-600">
//                 You are successfully logged in!
//               </p>
//               <button
//                 onClick={logoutHandler}
//                 className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </>
//       ) : (
//         // ====== When Not Logged In ======
//         <Login />
//       )}

//       {/* Toast Notifications */}
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         hideProgressBar={false}
//         pauseOnHover
//         draggable
//         theme="colored"
//       />
//     </>
//   );
// };

// export default App;




import React, { useContext } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddMentor from './pages/Admin/AddMentor';
import MentorsList from './pages/Admin/MentorsList';

const App = () => {
  const { aToken } = useContext(AdminContext);

  return (
    <>
      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        pauseOnHover
        draggable
        theme="colored"
      />

      {/* If NOT logged in → show only Login */}
      {!aToken ? (
        <Login />
      ) : (
        <>
          {/* Logged in layout */}
          <Navbar />
          <div className="flex items-start">
            <Sidebar />
            <div className="flex-1 p-4">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/admin-dashboard" element={<Dashboard />} />
                <Route path="/all-appointments" element={<AllAppointments />} />
                <Route path="/add-mentor" element={<AddMentor />} />
                <Route path="/mentors-list" element={<MentorsList />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default App;





// import React, { useContext } from 'react';
// import { AdminContext } from './context/AdminContext';
// import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';
// import Login from './pages/login';
// import Dashboard from './pages/Admin/Dashboard';
// import AllAppointments from './pages/Admin/AllAppointments';
// import AddMentor from './pages/Admin/AddMentor';
// import MentorsList from './pages/Admin/MentorsList';
// import { Routes, Route } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const App = () => {
//   const { aToken } = useContext(AdminContext);

//   return (
//     <>
//       {/* Toast Notifications */}
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         hideProgressBar={false}
//         pauseOnHover
//         draggable
//         theme="colored"
//       />

//       {/* If NOT logged in → show only Login */}
//       {!aToken ? (
//         <Login />
//       ) : (
//         <>
//           {/* Logged in layout */}
//           <Navbar />
//           <div className="flex items-start">
//             <Sidebar />
//             <div className="flex-1 p-4">
//               <Routes>
//                 <Route path="/" element={<Dashboard />} />
//                 <Route path="/admin-dashboard" element={<Dashboard />} />
//                 <Route path="/all-appointments" element={<AllAppointments />} />
//                 <Route path="/add-mentor" element={<AddMentor />} />
//                 <Route path="/mentors-list" element={<MentorsList />} />
//               </Routes>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default App;

