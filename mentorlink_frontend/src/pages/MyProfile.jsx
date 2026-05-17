// import React from 'react'
// import { useState } from 'react'
// import { assets } from '../assets/assets'

// const MyProfile = () => {

//   const [userData, setUserData] = useState({
//     name: "Sophia Williams",
//     image: assets.profile_pic,
//     email: "sophiawilliams@gmail.com",
//     phone: '+94 77 765 4321',
//     address: {
//       line1: "45/3, Sunrise Avenue,",
//       line2: "Chundikuli, Jaffna, Sri Lanka"
//     },
//     gender: 'Female',
//     dob: '2000-01-20'
//   })

//   const [isEdit, setIsEdit] = useState(false)

//   return (
//     <div className='max-w-lg flex flex-col gap-2 text-sm '>
//       <img className='w-36 rounded ' src={userData.image} alt='' />

//       {
//         isEdit
//           ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4 ' type='text' value={userData.name} onChange={e => ({ ...prev, name: e.target.value })} />
//           : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
//       }
//       <hr className='bg-zinc-400 h-[1px] border-none'/>
//       <div >
//         <p className='text-neutral-500 underline mr-3'>CONTACT INFORMATION</p>
//         <div className='grid grid-cols-[1fr-3fr] gap-v-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Email id:</p>
//           <p className='text-blue-500'>{userData.email}</p>
//           <p className='font-medium'>Phone:</p>
//           {
//             isEdit
//               ? <input className='bg-gray-100 max-w-52 ' type='text' value={userData.phone} onChange={e => ({ ...prev, phone: e.target.value })} />
//               : <p className='text-blue-400'>{userData.phone}</p>
//           }
//           <p>Address:</p>
//           {
//             isEdit
//             ?<p>
//               <input onChange={(e)=>setUserData({...prev, address: {...prev.address, line1: e.target.value}})} value={userData.address.line1} type="text" />
//               <br/>
//               <input onChange={(e)=>setUserData({...prev, address: {...prev.address, line2: e.target.value}})} value={userData.address.line2} type="text" />
//             </p>
//             :<p>
//               {userData.address.line1}
//               <br/>
//               {userData.address.line2}
//             </p>
//           }
//         </div>
//       </div>
//       <div>
//         <p>BASIC INFORMATION</p>
//         <div>
//           <p>Gender:</p>
//           {
//             isEdit
//               ? <select onChange={(e) => setUserData(prev  => ({...prev, gender: e.target.value}))} value={userData.gender}>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//               </select>
//               : <p>{userData.gender}</p>
//           }
//           <p>Birthday:</p>
//           {
//             isEdit
//             ? <input type='date' onChange={(e) => setUserData(prev  => ({...prev, dob: e.target.value}))} value={userData.dob}/>
//             : <p>{userData.dob}</p>
//           }
//         </div>
//       </div>
//       {
//         isEdit
//         ? <button onClick={()=>setIsEdit(false)}>Save Information</button>
//         : <button onClick={()=>setIsEdit(true)}>Edit</button>
//       }
//     </div>
//   )
// }

// export default MyProfile




import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Sophia Williams",
    image: assets.profile_pic,
    email: "sophiawilliams@gmail.com",
    phone: '+94 77 765 4321',
    address: {
      line1: "45/3, Sunrise Avenue,",
      line2: "Chundikuli, Jaffna, Sri Lanka"
    },
    gender: 'Female',
    dob: '2000-01-20'
  })

  const [isEdit, setIsEdit] = useState(false)

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4 text-sm text-gray-700 border border-gray-100">
      {/* Profile Picture */}
      <div className="flex flex-col items-center">
        <img
          className="w-32 h-32 object-cover rounded-full border-4 border-blue-100 shadow-md"
          src={userData.image}
          alt="profile"
        />
        {
          isEdit ? (
            <input
              className="bg-gray-50 text-2xl font-semibold text-center mt-4 border-b-2 border-blue-300 focus:outline-none"
              type="text"
              value={userData.name}
              onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
            />
          ) : (
            <p className="font-semibold text-2xl text-neutral-800 mt-4">
              {userData.name}
            </p>
          )
        }
      </div>

      <hr className="bg-zinc-300 h-[1px] border-none my-2" />

      {/* Contact Information */}
      <div>
        <p className="text-neutral-500 font-semibold mb-2">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_2fr] gap-y-2">
          <p className="font-medium">Email:</p>
          <p className="text-blue-500">{userData.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 px-2 py-1 rounded w-48 focus:outline-none focus:ring-2 focus:ring-blue-200"
              type="text"
              value={userData.phone}
              onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
            />
          ) : (
            <p className="text-blue-400">{userData.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <div className="flex flex-col gap-1">
              <input
                className="bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value }
                  }))
                }
                value={userData.address.line1}
                type="text"
              />
              <input
                className="bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value }
                  }))
                }
                value={userData.address.line2}
                type="text"
              />
            </div>
          ) : (
            <p>
              {userData.address.line1} <br /> {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      <hr className="bg-zinc-300 h-[1px] border-none my-2" />

      {/* Basic Information */}
      <div>
        <p className="text-neutral-500 font-semibold mb-2">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_2fr] gap-y-2">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
              value={userData.gender}
              className="bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p>{userData.gender}</p>
          )}

          <p className="font-medium">Birthday:</p>
          {isEdit ? (
            <input
              type="date"
              onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
              value={userData.dob}
              className="bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          ) : (
            <p>{userData.dob}</p>
          )}
        </div>
      </div>

      {/* Edit / Save Button */}
      <div className="flex justify-end mt-4">
        {isEdit ? (
          <button
            onClick={() => setIsEdit(false)}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all shadow-sm"
          >
            Save Information
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-all shadow-sm"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default MyProfile
