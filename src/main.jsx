import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import './styles/index.css'
import App from './Pages/App.jsx'
import NotFound from './Pages/NotFound.jsx';
import Login  from './Pages/auth/Login.jsx';
import Signup from './Pages/auth/Signup.jsx';
import Dashboard from './Pages/dashboard/Dashboard.jsx';


createRoot(document.getElementById('root')).render(
  <>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path="/Dasboard" element={<Dashboard/>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
  </>
)
