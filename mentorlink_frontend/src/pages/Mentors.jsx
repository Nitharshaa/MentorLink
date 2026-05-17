// import React, { useContext, useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'
// import { useNavigate } from 'react-router-dom';

// const Mentors = () => {
//   const { speciality } = useParams()
//   const[filterMen, setFilterMen] = useState([])
//   const{mentors} =useContext(AppContext)
//   const navigate = useNavigate();

//   const applyFilter = () => {
//     if (speciality) {
//       setFilterMen(mentors.filter(men => men.speciality.toLowerCase() === speciality))
//     }else{
//       setFilterMen(mentors)
//     }
//   }

//   useEffect(()=> { 
//     applyFilter()
//   },[mentors, speciality])

//   return (
//     <div>
//       <p>Browse through the mentors specialist.</p>
//       <div>
//         <div>
//             <p>Software</p>
//             <p>Full-Stack</p>
//             <p>AI</p>
//             <p>Cloud</p>
//             <p>Cybersecurity</p>
//             <p>Data</p>

//         </div>
//         <div className='w-full-grid grid-cols-auto gap-4 gap-y-6'>
//           {
//              filterMen.map((mentor) => (
//           <div
//             onClick={()=>navigate(`/appointment/${mentor._id}`)}
//             key={mentor._id}
//             className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer"
//           >
//             <img
//               src={mentor.image}
//               alt={mentor.name}
//               className="w-24 h-24 object-cover rounded-full mb-4"
//             />
//             <div className="flex items-center gap-2 mb-2">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm text-gray-500">{mentor.availability}</p>
//             </div>
//             <p className="text-lg font-medium text-center">{mentor.name}</p>
//             <p className="text-gray-600 text-center">{mentor.title}</p>
//           </div>
//         ))
//           }
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Mentors







// import React, { useContext, useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'
// import { useNavigate } from 'react-router-dom'

// const Mentors = () => {
//   const { speciality } = useParams()
//   const [filterMen, setFilterMen] = useState([])
//   const { mentors } = useContext(AppContext)
//   const navigate = useNavigate()

//   const categories = ["Software", "Full-Stack", "AI", "Cloud", "Cybersecurity", "Data"]

//   const applyFilter = () => {
//     if (speciality) {
//       setFilterMen(
//         mentors.filter(
//           (men) => men.speciality.toLowerCase() === speciality.toLowerCase()
//         )
//       )
//     } else {
//       setFilterMen(mentors)
//     }
//   }

//   useEffect(() => {
//     applyFilter()
//   }, [mentors, speciality])

//   return (
//     <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 flex flex-col lg:flex-row gap-6">
      
//       {/* Left Menu */}
//       <aside className="lg:w-1/4 bg-white p-4 rounded-2xl shadow-md flex-shrink-0 sticky top-6 h-fit">
//         <h2 className="text-xl font-bold mb-4 text-gray-800">Specialities</h2>
//         <div className="flex flex-col gap-3">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => navigate(`/mentors/${cat.toLowerCase()}`)}
//               className={`text-left px-4 py-2 rounded-full font-medium transition 
//                           ${
//                             speciality?.toLowerCase() === cat.toLowerCase()
//                               ? 'bg-blue-500 text-white'
//                               : 'bg-gray-200 text-gray-700 hover:bg-blue-400 hover:text-white'
//                           }`}
//             >
//               {cat}
//             </button>
//           ))}
//           <button
//             onClick={() => navigate(`/mentors`)}
//             className={`text-left px-4 py-2 rounded-full font-medium transition 
//                         ${!speciality ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-400 hover:text-white'}`}
//           >
//             All
//           </button>
//         </div>
//       </aside>

//       {/* Right: Mentors Grid */}
//       <main className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filterMen.length > 0 ? (
//           filterMen.map((mentor) => (
//             <div
//               key={mentor._id}
//               onClick={() => navigate(`/appointment/${mentor._id}`)}
//               className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
//             >
//               <img
//                 src={mentor.image}
//                 alt={mentor.name}
//                 className="w-28 h-28 object-cover rounded-full mb-4"
//               />
//               <div className="flex items-center gap-2 mb-2">
//                 <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//                 <p className="text-sm text-gray-500">{mentor.availability}</p>
//               </div>
//               <p className="text-lg font-semibold text-center">{mentor.name}</p>
//               <p className="text-gray-600 text-center">{mentor.title}</p>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500 text-center col-span-full">No mentors found in this category.</p>
//         )}
//       </main>
//     </div>
//   )
// }

// export default Mentors



import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const Mentors = () => {
  const { speciality } = useParams()
  const [filterMen, setFilterMen] = useState([])
  const { mentors } = useContext(AppContext)
  const navigate = useNavigate()

  const categories = ["Software", "Full-Stack", "AI", "Cloud", "Cybersecurity", "Data"]

  const applyFilter = () => {
    if (speciality) {
      setFilterMen(
        mentors.filter(
          (men) => men.speciality.toLowerCase() === speciality.toLowerCase()
        )
      )
    } else {
      setFilterMen(mentors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [mentors, speciality])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">

      {/* Left Menu */}
      <aside className="lg:w-1/4 bg-white p-4 rounded-2xl shadow-md flex-shrink-0 sticky top-6 h-fit">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Specialities</h2>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate(`/mentors`)}
            className={`text-left px-4 py-2 rounded-full font-medium transition 
                        ${!speciality ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-400 hover:text-white'}`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => navigate(`/mentors/${cat.toLowerCase()}`)}
              className={`text-left px-4 py-2 rounded-full font-medium transition 
                          ${speciality?.toLowerCase() === cat.toLowerCase()
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-blue-400 hover:text-white cursor-pointer'
                          }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </aside>

      {/* Right: Mentors Grid */}
      <main className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filterMen.length > 0 ? (
          filterMen.map((mentor) => (
            <div
              key={mentor._id}
              onClick={() => navigate(`/appointment/${mentor._id}`)}
              className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
            >
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-28 h-28 object-cover rounded-full mb-4 cursor-pointer"
              />
              <div className="flex items-center gap-2 mb-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <p className="text-sm text-gray-500">{mentor.availability}</p>
              </div>
              <p className="text-lg font-semibold text-center">{mentor.name}</p>
              <p className="text-gray-600 text-center">{mentor.title}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">No mentors found in this category.</p>
        )}
      </main>
    </div>
  )
}

export default Mentors
