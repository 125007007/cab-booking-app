import React, { useEffect, useState } from 'react';
     import axios from 'axios';
     import { useNavigate } from 'react-router-dom';

     const AdminUsers = ({ user }) => {
       const [users, setUsers] = useState([]);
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
         axios.get('http://localhost:5000/api/users', {
           headers: { Authorization: `Bearer ${token}` }
         })
           .then(response => setUsers(response.data))
           .catch(error => {
             console.error('Error fetching users:', error);
             setError(error.response?.data?.error || 'Failed to fetch users');
           });
       }, [navigate, user]);

       return (
         <div className="container mt-4">
           <h1 className="display-4 mb-4">Manage Users</h1>
           {error && (
             <div className="alert alert-danger" role="alert">
               {error} {error.includes('log in') && <a href="/login" className="alert-link">Log in here</a>}
             </div>
           )}
           <ul className="list-group">
             {users.map(user => (
               <li key={user._id} className="list-group-item">
                 <strong>{user.name}</strong> ({user.email}, {user.role})<br />
                 Phone: {user.phoneNumber}<br />
                 {user.address && `Address: ${user.address}`}
               </li>
             ))}
           </ul>
         </div>
       );
     };

     export default AdminUsers;