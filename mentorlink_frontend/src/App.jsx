import React from 'react';
import { Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
// import Mentors from './pages/Mentors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppointments from './pages/MyAppointments'
import Appointment from './pages/Appointment';
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import Mentors from './pages/Mentors'
//import { ToastContainer, toast } from 'react-toastify';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  return (
    // <div className='mx-4 sm:mx-[10%]'>
    <div className='flex flex-col min-h-screen mx-4 sm:mx-[10%]'>
      <ToastContainer />
      
      <Navbar />
      <main className="flex-grew mt-20 mb-10">
      <Routes>
        <Route path='/' element={<Home />}/>
        
        <Route path='/mentors/:speciality?' element={<Mentors />}/>
        {/* <Route path='/mentors' element={<Mentors />}/> */}
        <Route path='/login' element={<Login />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/my-profile' element={<MyProfile />}/>
        <Route path='/my-appointments' element={<MyAppointments />}/>
        <Route path='/appointment/:menId' element={<Appointment />}/>
      </Routes>
      </main>
      <Footer />
    </div>
    
  );
};

export default App;





