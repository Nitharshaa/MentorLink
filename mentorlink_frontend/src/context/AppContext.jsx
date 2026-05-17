// import { createContext, useState } from "react";

// // import { mentors } from "../assets/assets";
// import axios from 'axios'



// export const AppContext = createContext()

// const AppContextProvider = (props) => {

//     const currencySymbol = '$'
//     const backendUrl = import.meta.env.VITE_BACKEND_URL
//     const [mentors,setMentors] = useState([])

//     const value = {
//         mentors,
//         currencySymbol
//     };

//     const getMentorsData = async () => {
//         try {
//             const {data} = await axios.get(backendUrl + '/api/mentor/list')
//             if (data.success) {
//                 setMentors(data.mentors)
//             }
//         } catch (error) {
            
//         }
//     }

//     return (
//         <AppContext.Provider value={value}>
//             {props.children}
//         </AppContext.Provider>
//     );


// };

// export default AppContextProvider






import { createContext, useState, useEffect } from "react";
import axios from "axios";
//import { mentors } from "../assets/assets";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const currencySymbol = "$";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [mentors, setMentors] = useState([]);

  // ✅ Function to fetch mentors
  // const getMentorsData = async () => {
  //   try {
  //     const { data } = await axios.get(`${backendUrl}/api/mentor/list`);
  //     if (data.success) {
  //       setMentors(data.mentors);
  //     } else {
  //       console.error("Failed to fetch mentors:", data.message);
  //       toast.error(data.message)
  //     }
  //   } catch (error) {
  //     console.error("Error fetching mentors:", error.message);
  //     toast.error(error.message)
  //   }
  // };

  const getMentorsData = async () => {
  try {
    const { data } = await axios.get(`${backendUrl}/api/mentor/list`);
    console.log("API RESPONSE:", data); // 👈 add this

    if (data.success) {
      setMentors(data.mentors);
    }
  } catch (error) {
    console.log(error);
  }
};

  // ✅ Automatically call once on mount
  useEffect(() => {
    getMentorsData();
  }, []);

  const value = {
    mentors,
    currencySymbol,
    backendUrl,
    getMentorsData, // optional: export function if needed elsewhere
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
