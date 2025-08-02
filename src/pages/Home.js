import React, { useState, useEffect } from 'react';
     import axios from 'axios';
     import { useLocation } from 'react-router-dom';

     const Home = () => {
       const [areas, setAreas] = useState([]);
       const [error, setError] = useState(null);
       const location = useLocation();

       useEffect(() => {
         if (location.state?.error) {
           setError(location.state.error);
         }
         axios.get('http://localhost:5000/api/areas')
           .then(response => {
             setAreas(response.data);
             if (response.data.length === 0) {
               setError('No service areas available. Contact an admin to add areas.');
             } else {
               setError(null);
             }
           })
           .catch(error => {
             console.error('Error fetching areas:', error);
             setError(error.response?.data?.error || `Failed to load service areas: ${error.message}. Please check if the backend is running.`);
           });
       }, [location]);

       return (
         <div className="container mt-4">
           <h1 className="display-4 mb-4">Welcome to Cab Booking</h1>
           {error && (
             <div className="alert alert-danger" role="alert">
               {error}
             </div>
           )}
           <h2 className="h5 mb-3">Available Service Areas</h2>
           {areas.length > 0 ? (
             <ul className="list-group">
               {areas.map(area => (
                 <li key={area._id} className="list-group-item">{area.name}</li>
               ))}
             </ul>
           ) : (
             <p>No areas available.</p>
           )}
         </div>
       );
     };

     export default Home;