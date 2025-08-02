import React from 'react';
     import { Link, useNavigate } from 'react-router-dom';

     const Navbar = ({ user, setUser }) => {
       const navigate = useNavigate();

       const handleLogout = () => {
         localStorage.removeItem('token');
         setUser(null);
         navigate('/');
       };

       return (
         <nav className="navbar navbar-expand-lg navbar-light bg-light">
           <div className="container-fluid">
             <Link className="navbar-brand" to="/">Cab Booking</Link>
             <button
               className="navbar-toggler"
               type="button"
               data-bs-toggle="collapse"
               data-bs-target="#navbarNav"
               aria-controls="navbarNav"
               aria-expanded="false"
               aria-label="Toggle navigation"
             >
               <span className="navbar-toggler-icon"></span>
             </button>
             <div className="collapse navbar-collapse" id="navbarNav">
               <ul className="navbar-nav me-auto">
                 <li className="nav-item">
                   <Link className="nav-link" to="/">Home</Link>
                 </li>
                 {(!user || user.role !== 'admin') && (
                   <li className="nav-item">
                     <Link className="nav-link" to="/booking">Book a Cab</Link>
                   </li>
                 )}
                 {user && user.role === 'admin' && (
                   <>
                     <li className="nav-item">
                       <Link className="nav-link" to="/admin/users">Users</Link>
                     </li>
                     <li className="nav-item">
                       <Link className="nav-link" to="/admin/areas">Areas</Link>
                     </li>
                   </>
                 )}
               </ul>
               <div className="d-flex">
                 {user ? (
                   <div className="dropdown">
                     <button
                       className="btn btn-outline-primary dropdown-toggle"
                       type="button"
                       id="userDropdown"
                       data-bs-toggle="dropdown"
                       aria-expanded="false"
                     >
                       {user.email}
                     </button>
                     <ul className="dropdown-menu" aria-labelledby="userDropdown">
                       <li>
                         <button className="dropdown-item" onClick={handleLogout}>
                           Logout
                         </button>
                       </li>
                     </ul>
                   </div>
                 ) : (
                   <>
                     <Link className="btn btn-outline-primary me-2" to="/login">Login</Link>
                     <Link className="btn btn-primary" to="/signup">Sign Up</Link>
                   </>
                 )}
               </div>
             </div>
           </div>
         </nav>
       );
     };

     export default Navbar;