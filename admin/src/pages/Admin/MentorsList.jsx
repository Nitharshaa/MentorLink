// import React from 'react'
// import { useContext } from 'react'
// import { AdminContext } from '../../context/AdminContext'
// import { useEffect } from 'react'

// const MentorsList = () => {

//   const {mentors, aToken, getAllMentors} = useContext(AdminContext)

//   useEffect(()=>{
//     if (aToken) {
//       getAllMentors()
//     }
//   },[aToken])

//   return (
//     <div>
//        <h1>All Mentors</h1>
//        <div>
//         {
//           mentors.map((item,index)=>(
//             <div key={index}>
//                <img src={item.image} alt=''/>
//                <div>
//                 <p>{item.name}</p>
//                 <p>{item.speciality}</p>
//                 <div>
//                   <input type='checkbox' checked={item.available} readOnly/>
//                   <p>Available</p>
//                 </div>
//                </div>

//             </div>
//           ))
//         }
//        </div>
//     </div>
//   )
// }

// export default MentorsList






import React, { useContext, useEffect } from 'react';
import { AdminContext } from '../../context/AdminContext';

const MentorsList = () => {
  const { mentors, aToken, getAllMentors, changeAvailablity } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllMentors();
    }
  }, [aToken]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">All Mentors</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-32 h-32 object-cover rounded-full border-4 border-indigo-200 mb-4"
            />
            <div>
              <p className="text-lg font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-indigo-600 mb-3">{item.speciality}</p>
              <div className="flex items-center justify-center gap-2">
                <input
                  onChange={()=>changeAvailablity(item._id)}
                  type="checkbox"
                  checked={item.available}
                  readOnly
                  className="w-4 h-4 accent-indigo-500"
                />
                <p className="text-sm text-gray-600">Available</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MentorsList;
