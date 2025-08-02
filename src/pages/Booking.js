import React, { useState, useEffect } from 'react';
     import axios from 'axios';
     import { useNavigate } from 'react-router-dom';

     const Booking = () => {
       const [formData, setFormData] = useState({
         date: '',
         time: '',
         area: ''
       });
       const [areas, setAreas] = useState([]);
       const [error, setError] = useState(null);
       const navigate = useNavigate();

       useEffect(() => {
         axios.get('http://localhost:5000/api/areas')
           .then(response => {
             setAreas(response.data);
             if (response.data.length === 0) {
               setError('No service areas available. Contact an admin to add areas.');
             }
           })
           .catch(error => {
             console.error('Error fetching areas:', error);
             setError(error.response?.data?.error || 'Failed to load service areas.');
           });
       }, []);

       const handleChange = (e) => {
         setFormData({ ...formData, [e.target.name]: e.target.value });
       };

       const handleSubmit = (e) => {
         e.preventDefault();
         const token = localStorage.getItem('token');
         if (!token) {
           setError('Please log in to book a cab.');
           navigate('/login', { state: { error: 'Please log in to book a cab.' } });
           return;
         }
         axios.post('http://localhost:5000/api/bookings', formData, {
           headers: { Authorization: `Bearer ${token}` }
         })
           .then(response => {
             alert('Booking successful!');
             setError(null);
             setFormData({ date: '', time: '', area: '' });
           })
           .catch(error => {
             console.error('Error booking cab:', error);
             setError(error.response?.data?.error || 'Failed to book cab');
           });
       };

       return (
         <div className="container mt-4">
           <h1 className="display-4 mb-4">Book a Cab</h1>
           {error && (
             <div className="alert alert-danger" role="alert">
               {error} {error.includes('log in') && <a href="/login" className="alert-link">Log in here</a>}
             </div>
           )}
           <form onSubmit={handleSubmit} className="w-50">
             <div className="mb-3">
               <label htmlFor="date" className="form-label">Date</label>
               <input
                 type="date"
                 id="date"
                 name="date"
                 value={formData.date}
                 onChange={handleChange}
                 className="form-control"
                 required
               />
             </div>
             <div className="mb-3">
               <label htmlFor="time" className="form-label">Time</label>
               <input
                 type="time"
                 id="time"
                 name="time"
                 value={formData.time}
                 onChange={handleChange}
                 className="form-control"
                 required
               />
             </div>
             <div className="mb-3">
               <label htmlFor="area" className="form-label">Area</label>
               <select
                 id="area"
                 name="area"
                 value={formData.area}
                 onChange={handleChange}
                 className="form-select"
                 required
               >
                 <option value="">Select Area</option>
                 {areas.map(area => (
                   <option key={area._id} value={area._id}>{area.name}</option>
                 ))}
               </select>
             </div>
             <button type="submit" className="btn btn-primary">
               Book Now
             </button>
           </form>
         </div>
       );
     };

     export default Booking;