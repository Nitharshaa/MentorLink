import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const AddMentor = () => {
  const [menImg, setMenImg] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [experience, setExperience] = useState('1 Year');
  const [hourly_rate, setHourly_rate] = useState('');
  const [about, setAbout] = useState('');
  const [speciality, setSpeciality] = useState('Software');
  const [company, setCompany] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');


  const { backendUrl, aToken } = useContext(AdminContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!menImg) {
        return toast.error('Image Not Selected');
      }

      const formData = new FormData();
      formData.append('image', menImg);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('password', password);
      formData.append('experience', experience);
      formData.append('hourly_rate', Number(hourly_rate));
      formData.append('about', about);
      formData.append('speciality', speciality);
      formData.append('company', company);
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));

      // console log formdata
      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`);

      })

      const { data } = await axios.post(backendUrl + '/api/admin/add-mentor', formData, { headers: { aToken } })

      if (data.success) {
        toast.success(data.message)
        setMenImg(false)
        setName('')
        setPassword('')
        setEmail('')
        setAddress1('')
        setAddress2('')
        setCompany('')
        setAbout('')
        setHourly_rate('')
      } else {
        toast.error(data.message)
        
      }

      // You can later send formData to backend using axios
      // Example:
      // axios.post(`${backendUrl}/api/admin/add-mentor`, formData, {
      //   headers: { atoken: aToken },
      // });

    } catch (error) {
      toast.error(error.message)
      console.error(error);
      // toast.error('Something went wrong!');
      
    }

    const mentorData = {
      name,
      email,
      password,
      experience,
      hourly_rate,
      about,
      speciality,
      company,
      address1,
      address2,
      image: menImg ? menImg.name : 'No Image',
    };

    console.log('Mentor Data:', mentorData);
    toast.success('Mentor added successfully!');
  };


//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     if (!menImg) {
//       return toast.error('Image Not Selected');
//     }

//     const formData = new FormData();
//     formData.append('image', menImg);
//     formData.append('name', name);
//     formData.append('email', email);
//     formData.append('password', password);
//     formData.append('experience', experience);
//     formData.append('hourly_rate', Number(hourly_rate));
//     formData.append('about', about);
//     formData.append('speciality', speciality);
//     formData.append('company', company);
//     formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));

//     const { data } = await axios.post(
//       `${backendUrl}/api/admin/add-mentor`,
//       formData,
//       { headers: { atoken: aToken } } // ✅ use lowercase "atoken" same as backend
//     );

//     if (data.success) {
//       toast.success(data.message || 'Mentor added successfully!');
//       console.log('Mentor Added:', data);
//     } else {
//       toast.error(data.message || 'Failed to add mentor');
//     }

//   } catch (error) {
//     console.error('Error adding mentor:', error);
//     toast.error('Something went wrong!');
//   }
// };


  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-8 mt-10"
    >
      <p className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Add Mentor
      </p>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Upload Image Section */}
        <div className="flex flex-col items-center gap-3 bg-gray-50 p-6 rounded-xl border border-gray-200 w-full lg:w-1/3">
          <label
            htmlFor="men-img"
            className="cursor-pointer flex flex-col items-center"
          >
            <img
              src={menImg ? URL.createObjectURL(menImg) : assets.upload_area}
              alt=""
              className="w-32 h-32 object-cover rounded-full border-2 border-dashed border-gray-300 p-2 hover:border-indigo-400 transition"
            />
            <p className="mt-2 text-sm text-gray-500 text-center">
              Upload Mentor <br /> Picture
            </p>
          </label>
          <input
            onChange={(e) => setMenImg(e.target.files[0])}
            type="file"
            id="men-img"
            hidden
          />
        </div>

        {/* Input Fields Section */}
        <div className="flex flex-col w-full lg:w-2/3 gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Mentor Name</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  required
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Mentor Email</p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Password</p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Experience</p>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i} value={`${i + 1} Year`}>
                      {i + 1} Year
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Hourly_rate</p>
                <input
                  type="number"
                  value={hourly_rate}
                  onChange={(e) => setHourly_rate(e.target.value)}
                  placeholder="Hourly_rate"
                  required
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Speciality</p>
                <select
                  value={speciality}
                  onChange={(e) => setSpeciality(e.target.value)}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                >
                  <option value="Software">Software</option>
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="AI">AI</option>
                  <option value="Cloud">Cloud</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Data">Data</option>
                </select>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Company</p>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company"
                  required
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Address</p>
                <input
                  type="text"
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                  placeholder="Address 1"
                  required
                  className="mt-1 mb-2 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
                <input
                  type="text"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  placeholder="Address 2"
                  required
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
            </div>
          </div>

          {/* About Mentor */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">About Mentor</p>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Write about mentor"
              rows={5}
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Add Mentor
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddMentor;
