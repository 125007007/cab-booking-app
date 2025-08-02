import React, { useState, useEffect } from 'react';
     import { BrowserRouter as Router, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
     import axios from 'axios';
     import Navbar from './components/Navbar';
     import Home from './pages/Home';
     import Booking from './pages/Booking';
     import Login from './pages/Login';
     import Signup from './pages/Signup';
     import AdminUsers from './pages/AdminUsers';
     import AdminAreas from './pages/AdminAreas';

     const App = () => {
       const [user, setUser] = useState(null);
       const navigate = useNavigate();
       const location = useLocation();

       useEffect(() => {
         const token = localStorage.getItem('token');
         if (token) {
           axios.get('http://localhost:5000/api/auth/me', {
             headers: { Authorization: `Bearer ${token}` }
           })
             .then(response => {
               setUser(response.data);
               // Redirect admins to /admin/users on login or signup
               if (response.data.role === 'admin' && (location.pathname === '/login' || location.pathname === '/signup')) {
                 navigate('/admin/users');
               }
             })
             .catch(error => {
               console.error('Error fetching user:', error);
               localStorage.removeItem('token');
               setUser(null);
             });
         }
       }, [navigate, location.pathname]);

       return (
         <div>
           <Navbar user={user} setUser={setUser} />
           <div className="container mt-4">
             <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/booking" element={<Booking />} />
               <Route path="/login" element={<Login setUser={setUser} />} />
               <Route path="/signup" element={<Signup setUser={setUser} />} />
               <Route path="/admin/users" element={<AdminUsers user={user} />} />
               <Route path="/admin/areas" element={<AdminAreas user={user} />} />
             </Routes>
           </div>
         </div>
       );
     };

     const AppWrapper = () => (
       <Router>
         <App />
       </Router>
     );

     export default AppWrapper;