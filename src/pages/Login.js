import React, { useState, useEffect } from 'react';
     import axios from 'axios';
     import { useNavigate, useLocation } from 'react-router-dom';

     const Login = ({ setUser }) => {
       const [formData, setFormData] = useState({ email: '', password: '' });
       const [error, setError] = useState(null);
       const navigate = useNavigate();
       const location = useLocation();

       useEffect(() => {
         if (location.state?.error) {
           setError(location.state.error);
         }
       }, [location]);

       const handleChange = (e) => {
         setFormData({ ...formData, [e.target.name]: e.target.value });
       };

       const handleSubmit = (e) => {
         e.preventDefault();
         axios.post('http://localhost:5000/api/auth/login', formData)
           .then(response => {
             localStorage.setItem('token', response.data.token);
             axios.get('http://localhost:5000/api/auth/me', {
               headers: { Authorization: `Bearer ${response.data.token}` }
             })
               .then(userResponse => {
                 setUser(userResponse.data);
                 alert('Login successful!');
                 if (userResponse.data.role === 'admin') {
                   navigate('/admin/users');
                 } else {
                   navigate('/');
                 }
               });
           })
           .catch(error => {
             console.error('Error logging in:', error);
             setError(error.response?.data?.error || `Failed to log in: ${error.message}. Please check the backend server.`);
           });
       };

       return (
         <div className="container mt-4">
           <h1 className="display-4 mb-4">Login</h1>
           {error && <div className="alert alert-danger">{error}</div>}
           <form onSubmit={handleSubmit} className="w-50">
             <div className="mb-3">
               <label htmlFor="email" className="form-label">Email</label>
               <input
                 type="email"
                 id="email"
                 name="email"
                 value={formData.email}
                 onChange={handleChange}
                 className="form-control"
                 required
               />
             </div>
             <div className="mb-3">
               <label htmlFor="password" className="form-label">Password</label>
               <input
                 type="password"
                 id="password"
                 name="password"
                 value={formData.password}
                 onChange={handleChange}
                 className="form-control"
                 required
               />
             </div>
             <button type="submit" className="btn btn-primary">Login</button>
           </form>
         </div>
       );
     };

     export default Login;