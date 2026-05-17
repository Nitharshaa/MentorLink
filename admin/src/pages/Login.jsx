


// import React, { useContext, useState } from 'react';
// import { AdminContext } from '../context/AdminContext';
// import axios from 'axios'
// import {toast} from 'react-toastify'

// const Login = () => {
//   const [state, setState] = useState('Admin');

//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')

//   const {setAToken, backendUrl} = useContext(AdminContext)

//   const onSubmitHandler = async (event) => {
//     event.preventDefault()

//     try {
      
//        if (state === 'Admin'){
//         const {data} = await axios.post(backendUrl + '/api/admin/login', {email,password})
//         if (data.success){
//           localStorage.setItem('aToken', data.token)
//           // console.log("Token type:", typeof data.token, "Token value:", data.token);
//           // console.log("Saved token:", localStorage.getItem('aToken'));
//           console.log(localStorage.getItem('aToken'));

//           console.log(data.token)
          
//           setAToken(data.token)
//           // localStorage.setItem('aToken', data.token)
//           // console.log("Token saved:", localStorage.getItem('aToken'));

//           // localStorage.setItem('testToken', '12345')
//           // localStorage.getItem('testToken') // should print '12345'


//         }else{
//           // toast.error(data.message)
//           toast.error(data.message);
//         }
//        }else{

//        }

//     } catch (error) {
      
//     }


//   }



//   return (
//     // <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
//     //   <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
//     //   <p className='text-2xl font-semibold m-auto'>
//     //     <span className='text-[#3d639b]'>{state} </span>Login
//     //   </p>
//     //   <div className='w-full'>
//     //     <p>Email</p>
//     //     <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type='email' required />
//     //   </div>
//     //   <div className='w-full'>
//     //     <p>Password</p>
//     //     <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type='password' required />
//     //   </div>
//     //   <button className='bg-[#3d639b] text-white w-full py-2 rounded-md text-base cursor-pointer'>Login</button>
//     //   {
//     //     state === 'Admin'
//     //     ? <p>Mentor Login? <span className='text-[#3d639b] underline cursor-pointer' onClick={()=>setState('Mentor')}>Click here</span></p>
//     //     : <p>Admin Login? <span className='text-[#3d639b] underline cursor-pointer' onClick={()=>setState('Admin')}>Click here</span></p>
//     //   }
//     //   </div>
//     // </form>


//     <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
//   <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
//     <p className='text-2xl font-semibold m-auto'>
//       <span className='text-[#3d639b]'>{state} </span>Login
//     </p>

//     <div className='w-full'>
//       <label htmlFor="email">Email</label>
//       <input
//         id="email"
//         name="email"
//         type="email"
//         autoComplete="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className='border border-[#DADADA] rounded w-full p-2 mt-1'
//         required
//       />
//     </div>

//     <div className='w-full'>
//       <label htmlFor="password">Password</label>
//       <input
//         id="password"
//         name="password"
//         type="password"
//         autoComplete="current-password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         className='border border-[#DADADA] rounded w-full p-2 mt-1'
//         required
//       />
//     </div>

//     <button className='bg-[#3d639b] text-white w-full py-2 rounded-md text-base cursor-pointer'>Login</button>

//     {state === 'Admin' ? (
//       <p>
//         Mentor Login?{' '}
//         <span
//           className='text-[#3d639b] underline cursor-pointer'
//           onClick={() => setState('Mentor')}
//         >
//           Click here
//         </span>
//       </p>
//     ) : (
//       <p>
//         Admin Login?{' '}
//         <span
//           className='text-[#3d639b] underline cursor-pointer'
//           onClick={() => setState('Admin')}
//         >
//           Click here
//         </span>
//       </p>
//     )}
//   </div>
// </form>

//   );
// };

// export default Login;







// import React, { useContext, useState } from 'react';
// import { AdminContext } from '../context/AdminContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const Login = () => {
//   const [state, setState] = useState('Admin');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const { aToken, setAToken, backendUrl } = useContext(AdminContext);

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       if (state === 'Admin') {
//         const { data } = await axios.post(`${backendUrl}/api/admin/login`, { email, password });

//         if (data.success && data.token) {
//           // Save token in localStorage
//           localStorage.setItem('aToken', data.token);
//           setAToken(data.token);
//           toast.success('Login successful!');

//           console.log('Token saved:', localStorage.getItem('aToken')); // debugging
//         } else {
//           // Show error toast
//           toast.error(data.message || 'Invalid credentials');
//         }
//       } else {
//         // You can add Mentor login logic here
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || 'Login failed');
//     }
//   };

//   // Logout handler to delete token
//   const logoutHandler = () => {
//     localStorage.removeItem('aToken');
//     setAToken(null);
//     toast.info('Logged out');
//     console.log('Token after logout:', localStorage.getItem('aToken')); // should be null
//   };

//   // If token exists, show a logout button instead of login form
//   if (aToken) {
//     return (
//       <div className="min-h-[80vh] flex items-center justify-center">
//         <div className="flex flex-col items-center p-8 border rounded-xl shadow-lg">
//           <p className="text-xl font-semibold mb-4">You are logged in!</p>
//           <button
//             onClick={logoutHandler}
//             className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
//         <p className="text-2xl font-semibold m-auto">
//           <span className="text-[#3d639b]">{state} </span>Login
//         </p>

//         <div className="w-full">
//           <label htmlFor="email">Email</label>
//           <input
//             id="email"
//             name="email"
//             type="email"
//             autoComplete="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border border-[#DADADA] rounded w-full p-2 mt-1"
//             required
//           />
//         </div>

//         <div className="w-full">
//           <label htmlFor="password">Password</label>
//           <input
//             id="password"
//             name="password"
//             type="password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border border-[#DADADA] rounded w-full p-2 mt-1"
//             required
//           />
//         </div>

//         <button className="bg-[#3d639b] text-white w-full py-2 rounded-md text-base cursor-pointer">
//           Login
//         </button>

//         {state === 'Admin' ? (
//           <p>
//             Mentor Login?{' '}
//             <span
//               className="text-[#3d639b] underline cursor-pointer"
//               onClick={() => setState('Mentor')}
//             >
//               Click here
//             </span>
//           </p>
//         ) : (
//           <p>
//             Admin Login?{' '}
//             <span
//               className="text-[#3d639b] underline cursor-pointer"
//               onClick={() => setState('Admin')}
//             >
//               Click here
//             </span>
//           </p>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Login;





// import React, { useContext, useState, useEffect } from 'react';
// import { AdminContext } from '../context/AdminContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate } from 'react-router-dom'; // ✅ For redirect after login

// const Login = () => {
//   const [state, setState] = useState('Admin');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const { aToken, setAToken, backendUrl } = useContext(AdminContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // ✅ If already logged in, redirect to dashboard (or any page)
//     if (aToken) {
//       navigate('/dashboard'); // change to your dashboard route
//     }
//   }, [aToken, navigate]);

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       if (state === 'Admin') {
//         const { data } = await axios.post(`${backendUrl}/api/admin/login`, { email, password });

//         if (data.success && data.token) {
//           localStorage.setItem('aToken', data.token);
//           setAToken(data.token);
//           toast.success('Login successful!');
//         } else {
//           toast.error(data.message || 'Invalid credentials');
//         }
//       } else {
//         // ✅ Future: Add mentor login logic here
//         toast.info('Mentor login coming soon.');
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || 'Login failed');
//     }
//   };

//   // ✅ If logged in, hide login form (since Navbar shows Logout)
//   if (aToken) {
//     return null;
//   }

//   // ✅ Show login form only when NOT logged in
//   return (
//     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
//         <p className="text-2xl font-semibold m-auto">
//           <span className="text-[#3d639b]">{state} </span>Login
//         </p>

//         <div className="w-full">
//           <label htmlFor="email">Email</label>
//           <input
//             id="email"
//             name="email"
//             type="email"
//             autoComplete="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border border-[#DADADA] rounded w-full p-2 mt-1"
//             required
//           />
//         </div>

//         <div className="w-full">
//           <label htmlFor="password">Password</label>
//           <input
//             id="password"
//             name="password"
//             type="password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border border-[#DADADA] rounded w-full p-2 mt-1"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="bg-[#3d639b] text-white w-full py-2 rounded-md text-base cursor-pointer"
//         >
//           Login
//         </button>

//         {state === 'Admin' ? (
//           <p>
//             Mentor Login?{' '}
//             <span
//               className="text-[#3d639b] underline cursor-pointer"
//               onClick={() => setState('Mentor')}
//             >
//               Click here
//             </span>
//           </p>
//         ) : (
//           <p>
//             Admin Login?{' '}
//             <span
//               className="text-[#3d639b] underline cursor-pointer"
//               onClick={() => setState('Admin')}
//             >
//               Click here
//             </span>
//           </p>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Login;






import React, { useContext, useState, useEffect } from 'react';
import { AdminContext } from '../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { aToken, setAToken, backendUrl } = useContext(AdminContext);
  const navigate = useNavigate();

  // ✅ Redirect if already logged in
  useEffect(() => {
    if (aToken) {
      navigate('/admin-dashboard'); // ✅ Correct path
    }
  }, [aToken, navigate]);

  // ✅ Handle Login Submit
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === 'Admin') {
        const { data } = await axios.post(`${backendUrl}/api/admin/login`, { email, password });

        if (data.success && data.token) {
          localStorage.setItem('aToken', data.token);
          setAToken(data.token);
          toast.success('Login successful!');
          navigate('/admin-dashboard'); // ✅ Redirect to dashboard
        } else {
          toast.error(data.message || 'Invalid credentials');
        }
      } else {
        toast.info('Mentor login coming soon.');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  // ✅ Hide login form if already logged in
  if (aToken) {
    return null;
  }

  // ✅ Login form
  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
        <p className="text-2xl font-semibold m-auto">
          <span className="text-[#3d639b]">{state} </span>Login
        </p>

        {/* Email Field */}
        <div className="w-full">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            required
          />
        </div>

        {/* Password Field */}
        <div className="w-full">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-[#3d639b] text-white w-full py-2 rounded-md text-base cursor-pointer hover:bg-[#2b4a7f] transition"
        >
          Login
        </button>

        {/* Toggle Login Type */}
        {state === 'Admin' ? (
          <p>
            Mentor Login?{' '}
            <span
              className="text-[#3d639b] underline cursor-pointer"
              onClick={() => setState('Mentor')}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Admin Login?{' '}
            <span
              className="text-[#3d639b] underline cursor-pointer"
              onClick={() => setState('Admin')}
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;








