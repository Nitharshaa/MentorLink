// import { createContext, useState } from "react";

// export const AdminContext = createContext()

// const AdminContextProvider = (props) => {

//     const [aToken, setAToken] = useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):'')

//     const backendUrl = import.meta.env.VITE_BACKEND_URL


//      const value = {
//          aToken,setAToken,
//          backendUrl
//      }

//      return (
//         <AdminContext.Provider value={value}>
//             {props.children}
//         </AdminContext.Provider>
//      )
// }

// export default AdminContextProvider





// import { createContext, useState, useEffect } from "react";

// export const AdminContext = createContext();

// const AdminContextProvider = (props) => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const [aToken, setAToken] = useState(localStorage.getItem('aToken') || '');

//   // 🔄 Keep localStorage in sync with state
//   useEffect(() => {
//     if (aToken) {
//       localStorage.setItem('aToken', aToken);
//     } else {
//       localStorage.removeItem('aToken');
//     }
//   }, [aToken]);

//   const value = {
//     aToken,
//     setAToken,
//     backendUrl
//   };

//   return (
//     <AdminContext.Provider value={value}>
//       {props.children}
//     </AdminContext.Provider>
//   );
// };

// export default AdminContextProvider;





import { createContext, useState, useEffect } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'
export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const [aToken, setAToken] = useState(localStorage.getItem('aToken') || '');
  const [mentors,setMentors] = useState([])
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const getAllMentors = async () => {
    try {
      console.log("Frontend Token:", aToken);
      const {data} = await axios.post(backendUrl + '/api/admin/all-mentors', {}, {headers:{atoken:aToken}})
      if (data.success) {
        setMentors(data.mentors)
        console.log(data.mentors);
        
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // ✅ Keep localStorage in sync when token changes
  useEffect(() => {
    if (aToken) {
      localStorage.setItem('aToken', aToken);
    } else {
      localStorage.removeItem('aToken');
    }
  }, [aToken]);


  const changeAvailablity = async (menId) =>{
    try {
      const {data} = await axios.post(backendUrl + '/api/admin/change-availablity', {menId},{headers:{aToken}})
      if (data.success) {
        toast.success(data.message)
        getAllMentors()

      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const value = {
    aToken,
    setAToken,
    backendUrl,
    mentors,
    getAllMentors,
    changeAvailablity

  };

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;





// import React, { createContext, useState } from 'react';

// export const AdminContext = createContext();

// export const AdminProvider = ({ children }) => {
//   const [aToken, setAToken] = useState(localStorage.getItem('atoken') || '');

//   return (
//     <AdminContext.Provider value={{ aToken, setAToken }}>
//       {children}
//     </AdminContext.Provider>
//   );
// };
