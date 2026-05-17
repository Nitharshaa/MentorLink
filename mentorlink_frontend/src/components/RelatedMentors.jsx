import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedMentors = ({speciality, menId}) => {

  const {mentors} = useContext(AppContext)
  const navigate = useNavigate()

  const [relMen, setRelMen] = useState([])

  useEffect(()=>{
    if(mentors.length > 0 && speciality){
        const mentorData = mentors.filter((men)=>men.speciality === speciality && men._id != menId)
        setRelMen(mentorData)
    }

  },[mentors,speciality,menId])


  return (
    <div>
        <div className="flex flex-col items-center gap-6 py-16 text-gray-800 w-full">
      <h1 className="text-3xl font-medium">Top Mentors to Book</h1>
      <p className="text-center text-gray-600 sm:w-1/2">
        Simply browse through our extensive list of trusted mentors.
      </p>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full px-4">
        {relMen.slice(0, 5).map((mentor) => (
          <div
            onClick={()=>{navigate(`/appointment/${mentor._id}`); scrollTo(0, 0)}}
            key={mentor._id}
            className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <img
              src={mentor.image}
              alt={mentor.name}
              className="w-24 h-24 object-cover rounded-full mb-4"
            />
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm text-gray-500">{mentor.availability}</p>
            </div>
            <p className="text-lg font-medium text-center">{mentor.name}</p>
            <p className="text-gray-600 text-center">{mentor.title}</p>
          </div>
        ))}
      </div>

      <button 
      onClick={() => {navigate('/mentors'); scrollTo(0, 0)}}
      className="mt-6 px-6 py-2 bg-[#2d6ca2] text-white rounded-lg hover:bg-blue-700 transition">
        More
      </button>
    </div>
    </div>
  )
}

export default RelatedMentors