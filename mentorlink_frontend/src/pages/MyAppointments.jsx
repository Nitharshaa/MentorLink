// import React, { useContext } from 'react'
// import { AppContext } from '../context/AppContext'

// const MyAppointments = () => {
  
//   const {mentors} = useContext(AppContext)


//   return (
//     <div>
//         <p>My Appointment</p>
//         <div>
//           {mentors.slice(0, 2).map((item, index)=>(
//             <div key={index}>
//               <div>
//                 <img src={item.image} alt=''/>
//               </div>
//               <div>
//                 <p>{item.name}</p>
//                 <p>{item.speciality}</p>
//                 <p>Address:</p>
//                 <p>{item.address.line1}</p>
//                 <p>{item.address.line2}</p>
//                 <p><span>Date & Time:</span> 25, July, 2024 / 8:30 PM</p>
//               </div>
//               <div></div>
//               <div>
//                 <button>Pay Online</button>
//                 <button>Cancel Appointment</button>
//               </div>
//             </div>
//           ))}
//         </div>
//     </div>
//   )
// }

// export default MyAppointments






import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {
  const { mentors } = useContext(AppContext)

  // You can change this to match your logo's exact hex color
  const mentorLinkBlue = '#3B82F6'

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-8 text-gray-800 text-center">
        My Appointments
      </h2>

      <div className="flex flex-col gap-6">
        {mentors.slice(0, 2).map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:shadow-lg transition-all"
          >
            {/* Left: Image */}
            <div className="flex-shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-full border border-gray-200 shadow-sm"
              />
            </div>

            {/* Middle: Info */}
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
              <p className="text-sm text-blue-600 font-medium mb-2">{item.speciality}</p>
              <p className="text-sm text-gray-600">🏢 {item.company}</p>
              <p className="text-sm text-gray-600">💼 {item.experience_display}</p>
              <p className="text-sm text-gray-600">💰 {item.hourly_rate_display}</p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-semibold">🗓 Date & Time:</span> 25 July 2024 / 8:30 PM
              </p>
            </div>

            {/* Right: Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium transition"
                style={{ backgroundColor: mentorLinkBlue }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#2563EB')} // darker shade on hover
                onMouseLeave={(e) => (e.target.style.backgroundColor = mentorLinkBlue)}
              >
                Pay Online
              </button>

              <button
                className="px-5 py-2 border border-gray-300 rounded-lg font-medium transition text-gray-700"
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#DC2626'
                  e.target.style.color = 'white'
                  e.target.style.borderColor = '#DC2626'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'white'
                  e.target.style.color = '#374151'
                  e.target.style.borderColor = '#D1D5DB'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments
