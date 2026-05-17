// import React, { useContext, useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'
// import { assets } from '../assets/assets'


// const Appointment = () => {

//   const {menId} = useParams()
//   const {mentors} = useContext(AppContext)

//   const [menInfo, setMenInfo] = useState(null)

//   const fetchMenInfo = async () => {
//     const menInfo = mentors.find(men => men._id === Number(menId))
//     setMenInfo(menInfo)
//     console.log(menInfo)
//   }

//   useEffect(()=>{
//     fetchMenInfo()
//   }, [mentors, menId])

//   return menInfo && (
//     <div>
//         {/* ........ Mentor Details.......... */}
//         <div className='flex flex-col sm:flex-row gap-4'>
//           <div>
//             {/* <img  src={menInfo.image} alt=''/> */}
//             <img src={menInfo?.image} alt='' />

//           </div>
//           <div>
//             {/* .........Men Info name, degree, experience......... */}
//             <p>{menInfo.name} 
//               <img src={assets.verified_icon} alt=''  />
//               </p>
//               <div>
//                 <p>{menInfo.title} - {menInfo.company}</p>
//                 <button>{menInfo.experience}</button>
//               </div>
//               {/* ..........Doctor About........ */}
//               <div>
//                 <p>About <img src={assets.info_icon} alt='' /></p>
//                 <p>{menInfo.about}</p>
//               </div>
//           </div>
//         </div>
//     </div>
//   )
// }

// export default Appointment






// import React, { useContext, useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'
// import { assets } from '../assets/assets'

// const Appointment = () => {
//   const { menId } = useParams()
//   const { mentors } = useContext(AppContext)
//   const [menInfo, setMenInfo] = useState(null)

//   const fetchMenInfo = async () => {
//     const menInfo = mentors.find(men => men._id === Number(menId))
//     setMenInfo(menInfo)
//     console.log(menInfo)
//   }

//   useEffect(() => {
//     fetchMenInfo()
//   }, [mentors, menId])

//   if (!menInfo) {
//     return <p className="text-center mt-10 text-gray-500">Loading mentor info...</p>
//   }

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-3xl shadow-lg">
        
//         {/* Mentor Image */}
//         <div className="flex-shrink-0">
//           <img
//             src={menInfo.image}
//             alt={menInfo.name}
//             className="w-48 h-48 sm:w-60 sm:h-60 object-cover rounded-2xl border border-gray-200"
//           />
//         </div>

//         {/* Mentor Info */}
//         <div className="flex-1 flex flex-col justify-between">
//           <div>
//             {/* Name and Verified */}
//             <h2 className="text-3xl font-bold flex items-center gap-2">
//               {menInfo.name}
//               {assets.verified_icon && (
//                 <img src={assets.verified_icon} alt="Verified" className="w-6 h-6"/>
//               )}
//             </h2>

//             {/* Title & Company */}
//             <p className="text-gray-700 mt-1 text-lg">
//               {menInfo.title} - <span className="font-medium">{menInfo.company}</span>
//             </p>

//             {/* Experience & Hourly Rate */}
//             <div className="flex items-center gap-4 mt-3">
//               <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.experience_display} Experience
//               </span>
//               <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.hourly_rate_display}
//               </span>
//               <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
//                 {menInfo.availability}
//               </span>
//             </div>

//             {/* Skills */}
//             <div className="flex flex-wrap gap-2 mt-4">
//               {menInfo.skills.map(skill => (
//                 <span
//                   key={skill}
//                   className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
//                 >
//                   {skill}
//                 </span>
//               ))}
//             </div>

//             {/* About Section */}
//             <div className="mt-6">
//               <h3 className="text-xl font-semibold flex items-center gap-2">
//                 About
//                 {assets.info_icon && (
//                   <img src={assets.info_icon} alt="Info" className="w-5 h-5"/>
//                 )}
//               </h3>
//               <p className="text-gray-600 mt-2 leading-relaxed">{menInfo.about}</p>
//             </div>
//           </div>

//           {/* Action Button (Optional) */}
//           <div className="mt-6">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-md transition">
//               Book Appointment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Appointment





// import React, { useContext, useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'
// import { assets } from '../assets/assets'

// const Appointment = () => {
//   const { menId } = useParams()
//   const { mentors } = useContext(AppContext)
//   const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
//   const [menInfo, setMenInfo] = useState(null)
//   const [menSlots, setMenSlots] = useState([])
//   const [slotIndex, setSlotIndex] = useState(0)
//   const [slotTime, setSlotTime] = useState('')


//   const getAvailableSlots = async () => {
//       setMenSlots([])

//       // getting current date
//       let today = new Date()

//       for(let i=0 ; i<7 ; i++){
//         // getting date with index
//         let currentDate = new Date(today)
//         currentDate.setDate(today.getDate()+i)

//         // setting end time of the date with index
//         let endTime = new Date()
//         endTime.setDate(today.getDate()+i)
//         endTime.setHours(21, 0, 0, 0)

//         // setting hours 
//         if(today.getDate()===currentDate.getDate()){
//           currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
//           currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
//         }else{
//           currentDate.setHours(10)
//           currentDate.setMinutes(0)
//         }

//         let timeSlots = []

//         while(currentDate < endTime){
//         let formattedTime = currentDate.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})

//           //  add slot to array
//           timeSlots.push({
//             datetime: new Date(currentDate),
//             time: formattedTime
              
            
//           })

//           // increment current time by 30 minutes 
//           currentDate.setMinutes(currentDate.getMinutes() +30)
//         }

//         setMenSlots(prev => ([...prev, timeSlots]))
//       }
//   }

//   useEffect(()=>{
//     getAvailableSlots()
//   },[menInfo])


//   useEffect(()=>{
//     console.log(menSlots)
//   },[menSlots])


//   useEffect(() => {
//     const mentor = mentors.find(m => m._id === Number(menId))
//     setMenInfo(mentor)
//   }, [mentors, menId])

//   if (!menInfo) {
//     return <p className="text-center mt-10 text-gray-500">Loading mentor info...</p>
//   }

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex flex-col sm:flex-row bg-white rounded-3xl shadow-lg overflow-hidden">
        
//         {/* Left Side: Mentor Image */}
//         <div className="sm:w-1/3 flex justify-center items-start p-6 bg-gray-50">
//           <img
//             src={menInfo.image}
//             alt={menInfo.name}
//             className="w-48 h-48 sm:w-60 sm:h-60 object-cover rounded-2xl border border-gray-200"
//           />
//         </div>

//         {/* Right Side: Mentor Details */}
//         <div className="sm:w-2/3 p-6 flex flex-col justify-between">
//           <div>
//             {/* Name and Verified */}
//             <h2 className="text-3xl font-bold flex items-center gap-2">
//               {menInfo.name}
//               {assets.verified_icon && (
//                 <img src={assets.verified_icon} alt="Verified" className="w-6 h-6"/>
//               )}
//             </h2>

//             {/* Title & Company */}
//             <p className="text-gray-700 mt-1 text-lg">
//               {menInfo.title} - <span className="font-medium">{menInfo.company}</span>
//             </p>

//             {/* Experience, Rate, Availability */}
//             <div className="flex items-center gap-4 mt-3">
//               <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.experience_display} Experience
//               </span>
//               <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.hourly_rate_display}
//               </span>
//               <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
//                 {menInfo.availability}
//               </span>
//             </div>

//             {/* Skills */}
//             <div className="flex flex-wrap gap-2 mt-4">
//               {menInfo.skills.map(skill => (
//                 <span
//                   key={skill}
//                   className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
//                 >
//                   {skill}
//                 </span>
//               ))}
//             </div>

//             {/* About Section */}
//             <div className="mt-6">
//               <h3 className="text-xl font-semibold flex items-center gap-2">
//                 About
//                 {assets.info_icon && (
//                   <img src={assets.info_icon} alt="Info" className="w-5 h-5"/>
//                 )}
//               </h3>
//               <p className="text-gray-600 mt-2 leading-relaxed">{menInfo.about}</p>
//             </div>
//           </div>

//           {/* Action Button */}
//           {/* <div className="mt-6">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-md transition">
//               Book Appointment
//             </button>
//           </div> */}
//         </div>
//       </div>


//       {/* .........Booking slots........ */}
//       <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
//           <P>Booking slots</P>
//           <div>
//             {
//               menSlots.length && menSlots.map((item, index)=>(
//                 <div key={index}>
//                   <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
//                   <p>{item[0] && item[0].datetime.getDate()}</p>
//                 </div>
//               ))
//             }
//           </div>
//       </div>
//     </div>
//   )
// }

// export default Appointment
 



// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { AppContext } from '../context/AppContext';
// import { assets } from '../assets/assets';

// const Appointment = () => {
//   const { menId } = useParams();
//   const { mentors } = useContext(AppContext);
//   const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

//   const [menInfo, setMenInfo] = useState(null);
//   const [menSlots, setMenSlots] = useState([]);
//   const [selectedDateIndex, setSelectedDateIndex] = useState(null);
//   const [selectedTime, setSelectedTime] = useState(null);

//   // Fetch mentor info
//   useEffect(() => {
//     const mentor = mentors.find(m => m._id === Number(menId));
//     setMenInfo(mentor);
//   }, [mentors, menId]);

//   // Generate available slots per day
//   useEffect(() => {
//     if (!menInfo) return;

//     const slotsPerDay = [];
//     const today = new Date();

//     for (let i = 0; i < 7; i++) {
//       const currentDate = new Date(today);
//       currentDate.setDate(today.getDate() + i);

//       const endTime = new Date(currentDate);
//       endTime.setHours(21, 0, 0, 0);

//       if (i === 0) {
//         currentDate.setHours(Math.max(currentDate.getHours() + 1, 10), 0, 0, 0);
//       } else {
//         currentDate.setHours(10, 0, 0, 0);
//       }

//       const daySlots = [];
//       while (currentDate < endTime) {
//         daySlots.push({
//           datetime: new Date(currentDate),
//           time: currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//         });
//         currentDate.setMinutes(currentDate.getMinutes() + 30);
//       }

//       slotsPerDay.push(daySlots);
//     }

//     setMenSlots(slotsPerDay);
//   }, [menInfo]);

//   if (!menInfo) {
//     return <p className="text-center mt-10 text-gray-500">Loading mentor info...</p>;
//   }

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex flex-col sm:flex-row bg-white rounded-3xl shadow-lg overflow-hidden">
//         {/* Left: Mentor Image */}
//         <div className="sm:w-1/3 flex justify-center items-start p-6 bg-gray-50">
//           <img
//             src={menInfo.image}
//             alt={menInfo.name}
//             className="w-48 h-48 sm:w-60 sm:h-60 object-cover rounded-2xl border border-gray-200"
//           />
//         </div>

//         {/* Right: Mentor Details */}
//         <div className="sm:w-2/3 p-6 flex flex-col justify-between">
//           <div>
//             <h2 className="text-3xl font-bold flex items-center gap-2">
//               {menInfo.name}
//               {assets.verified_icon && (
//                 <img src={assets.verified_icon} alt="Verified" className="w-6 h-6" />
//               )}
//             </h2>
//             <p className="text-gray-700 mt-1 text-lg">
//               {menInfo.title} - <span className="font-medium">{menInfo.company}</span>
//             </p>
//             <div className="flex items-center gap-4 mt-3 flex-wrap">
//               <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.experience_display} Experience
//               </span>
//               <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
//                 {menInfo.hourly_rate_display}
//               </span>
//               <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
//                 {menInfo.availability}
//               </span>
//             </div>

//             <div className="flex flex-wrap gap-2 mt-4">
//               {menInfo.skills.map(skill => (
//                 <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
//                   {skill}
//                 </span>
//               ))}
//             </div>

//             <div className="mt-6">
//               <h3 className="text-xl font-semibold flex items-center gap-2">
//                 About
//                 {assets.info_icon && (
//                   <img src={assets.info_icon} alt="Info" className="w-5 h-5" />
//                 )}
//               </h3>
//               <p className="text-gray-600 mt-2 leading-relaxed">{menInfo.about}</p>
//             </div>
//           </div>

//           {/* Booking Slots Section */}
//           <div className="mt-6">
//             <h3 className="text-xl font-semibold mb-4">Booking Slots</h3>

//             {/* Dates Selector */}
//             <div className="flex gap-2 mb-4 overflow-x-auto">
//               {menSlots.map((daySlots, index) => (
//                 <button
//                   key={index}
//                   onClick={() => {
//                     setSelectedDateIndex(index);
//                     setSelectedTime(null); // reset selected time when date changes
//                   }}
//                   className={`flex-shrink-0 px-4 py-2 rounded-lg border text-sm font-medium transition ${
//                     selectedDateIndex === index
//                       ? 'bg-blue-600 text-white border-blue-600'
//                       : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
//                   }`}
//                 >
//                   {daysOfWeek[daySlots[0].datetime.getDay()]} {daySlots[0].datetime.getDate()}
//                 </button>
//               ))}
//             </div>

//             {/* Time Slots */}
//             {selectedDateIndex !== null && menSlots[selectedDateIndex] && (
//               <div className="flex gap-2 overflow-x-auto py-2">
//                 {menSlots[selectedDateIndex].map((slot, idx) => (
                  
//                   <button
//                     key={idx}
//                     onClick={() => setSelectedTime(slot.time)}
//                     className={`flex-shrink-0 px-4 py-2 rounded-lg border text-sm font-medium transition ${
//                       selectedTime === slot.time
//                         ? 'bg-blue-600 text-white border-blue-600'
//                         : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
//                     }`}
//                   >
//                     {slot.time}
//                   </button>
//                 ))}
//               </div>
//               /* Book Appointment Button */
//     {selectedTime && (
//       <button
//         className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-md transition"
//         onClick={() => alert(`Appointment booked for ${selectedTime} on ${daysOfWeek[menSlots[selectedDateIndex][0].datetime.getDay()]} ${menSlots[selectedDateIndex][0].datetime.getDate()}`)}
//       >
//         Book Appointment
//       </button>
//             )}

//             {selectedTime && (
//               <p className="mt-3 text-blue-600 font-medium">
//                 Selected Slot: {selectedTime} on{' '}
//                 {daysOfWeek[menSlots[selectedDateIndex][0].datetime.getDay()]}{' '}
//                 {menSlots[selectedDateIndex][0].datetime.getDate()}
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Appointment;






import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import RelatedMentors from '../components/RelatedMentors';

const Appointment = () => {
  const { menId } = useParams();
  const { mentors } = useContext(AppContext);
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const [menInfo, setMenInfo] = useState(null);
  const [menSlots, setMenSlots] = useState([]);
  const [selectedDateIndex, setSelectedDateIndex] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Fetch mentor info
  useEffect(() => {
    if (!mentors || mentors.length === 0) return;
    
    //const mentor = mentors.find(m => m._id === Number(menId));

    const mentor = mentors.find(m => m._id === menId);

    setMenInfo(mentor);
  }, [mentors, menId]);

  // Generate available slots per day
  useEffect(() => {
    if (!menInfo) return;

    const slotsPerDay = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {
        currentDate.setHours(Math.max(currentDate.getHours() + 1, 10), 0, 0, 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      const daySlots = [];
      while (currentDate < endTime) {
        daySlots.push({
          datetime: new Date(currentDate),
          time: currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        });
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      slotsPerDay.push(daySlots);
    }

    setMenSlots(slotsPerDay);
  }, [menInfo]);

  if (!menInfo) {
    return <p className="text-center mt-10 text-gray-500">Loading mentor info...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex flex-col sm:flex-row bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* Left: Mentor Image */}
        <div className="sm:w-1/3 flex justify-center items-start p-6 bg-gray-50">
          <img
            src={menInfo.image}
            alt={menInfo.name}
            className="w-48 h-48 sm:w-60 sm:h-60 object-cover rounded-2xl border border-gray-200"
          />
        </div>

        {/* Right: Mentor Details */}
        <div className="sm:w-2/3 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-2">
              {menInfo.name}
              {assets.verified_icon && (
                <img src={assets.verified_icon} alt="Verified" className="w-6 h-6" />
              )}
            </h2>
            <p className="text-gray-700 mt-1 text-lg">
              {menInfo.title} - <span className="font-medium">{menInfo.company}</span>
            </p>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                {menInfo.experience_display} Experience
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                {menInfo.hourly_rate_display}
              </span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {menInfo.availability}
              </span>
            </div>

            {menInfo.skills && menInfo.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {menInfo.skills.map(skill => (
                  <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                About
                {assets.info_icon && (
                  <img src={assets.info_icon} alt="Info" className="w-5 h-5" />
                )}
              </h3>
              <p className="text-gray-600 mt-2 leading-relaxed">{menInfo.about}</p>
            </div>

            {/* Booking Slots Section */}
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-4">Booking Slots</h3>

              {/* Dates Selector */}
              <div className="flex gap-2 mb-4 overflow-x-auto">
                {menSlots.map((daySlots, index) => (
                  daySlots.length > 0 && (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedDateIndex(index);
                        setSelectedTime(null); // reset selected time when date changes
                      }}
                      className={`shrink-0 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                        selectedDateIndex === index
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {daysOfWeek[daySlots[0].datetime.getDay()]} {daySlots[0].datetime.getDate()}
                    </button>
                  )
                ))}
              </div>

              {/* Time Slots */}
              {selectedDateIndex !== null && menSlots[selectedDateIndex] && (
                <div className="flex flex-col gap-4">
                  <div className="flex gap-2 overflow-x-auto py-2">
                    {menSlots[selectedDateIndex] && menSlots[selectedDateIndex].map((slot, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`shrink-0 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedTime === slot.time
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>

                  {/* Book Appointment Button */}
                  {selectedTime && menSlots[selectedDateIndex] && menSlots[selectedDateIndex].length > 0 && (
                    <button
                      className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-md transition"
                      onClick={() =>
                        alert(
                          `Appointment booked for ${selectedTime} on ${daysOfWeek[menSlots[selectedDateIndex][0].datetime.getDay()]} ${menSlots[selectedDateIndex][0].datetime.getDate()}`
                        )
                      }
                    >
                      Book Appointment
                    </button>
                  )}

                  {/* Selected Slot Info */}
                  {selectedTime && menSlots[selectedDateIndex] && menSlots[selectedDateIndex].length > 0 && (
                    <p className="mt-2 text-blue-600 font-medium">
                      Selected Slot: {selectedTime} on{' '}
                      {daysOfWeek[menSlots[selectedDateIndex][0].datetime.getDay()]}{' '}
                      {menSlots[selectedDateIndex][0].datetime.getDate()}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* ..........Listing Related Doctors............. */}
      <RelatedMentors menId={menId} speciality={menInfo.speciality}/>
    </div>
  );
};

export default Appointment;






