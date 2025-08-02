import React, { useEffect, useState } from 'react';
     import axios from 'axios';
     import { useNavigate } from 'react-router-dom';

     const AdminAreas = ({ user }) => {
       const [areas, setAreas] = useState([]);
       const [newArea, setNewArea] = useState('');
       const [error, setError] = useState(null);
       const navigate = useNavigate();

       useEffect(() => {
         const token = localStorage.getItem('token');
         if (!token) {
           setError('Please log in as an admin.');
           navigate('/login', { state: { error: 'Please log in as an admin.' } });
           return;
         }
         if (!user || user.role !== 'admin') {
           setError('Admin access required.');
           navigate('/', { state: { error: 'Admin access required.' } });
           return;
         }
         axios.get('http://localhost:5000/api/areas', {
           headers: { Authorization: `Bearer ${token}` }
         })
           .then(response => setAreas(response.data))
           .catch(error => {
             console.error('Error fetching areas:', error);
             setError(error.response?.data?.error || 'Failed to fetch areas');
           });
       }, [navigate, user]);

       const handleAddArea = (e) => {
         e.preventDefault();
         const token = localStorage.getItem('token');
         axios.post('http://localhost:5000/api/areas', { name: newArea }, {
           headers: { Authorization: `Bearer ${token}` }
         })
           .then(response => {
             setAreas([...areas, response.data]);
             setNewArea('');
             setError(null);
           })
           .catch(error => {
             console.error('Error adding area:', error);
             setError(error.response?.data?.error || 'Failed to add area');
           });
       };

       return (
         <div className="container mt-4">
           <h1 className="display-4 mb-4">Manage Areas</h1>
           {error && (
             <div className="alert alert-danger" role="alert">
               {error} {error.includes('log in') && <a href="/login" className="alert-link">Log in here</a>}
             </div>
           )}
           <form onSubmit={handleAddArea} className="mb-4">
             <div className="input-group mb-3">
               <input
                 type="text"
                 value={newArea}
                 onChange={(e) => setNewArea(e.target.value)}
                 placeholder="Add new area"
                 className="form-control"
                 required
               />
               <button type="submit" className="btn btn-primary">
                 Add Area
               </button>
             </div>
           </form>
           <ul className="list-group">
             {areas.map(area => (
               <li key={area._id} className="list-group-item">{area.name}</li>
             ))}
           </ul>
         </div>
       );
     };

     export default AdminAreas;