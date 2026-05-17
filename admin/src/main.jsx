import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AdminContextProvider from './context/AdminContext.jsx'
import MentorContextProvider from './context/MentorContext.jsx'
import AppContextProvider from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AdminContextProvider>
      <MentorContextProvider>
        <AppContextProvider>
          <App />
        </AppContextProvider>

      </MentorContextProvider>

    </AdminContextProvider>

  </BrowserRouter>
)






// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import App from './App.jsx';
// import { BrowserRouter } from 'react-router-dom';

// // ✅ Correct imports — use curly braces if your contexts use named exports
// import { AdminProvider } from './context/AdminContext.jsx';
// import { MentorProvider } from './context/MentorContext.jsx';
// import { AppProvider } from './context/AppContext.jsx';

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <AdminProvider>
//         <MentorProvider>
//           <AppProvider>
//             <App />
//           </AppProvider>
//         </MentorProvider>
//       </AdminProvider>
//     </BrowserRouter>
//   </StrictMode>
// );
