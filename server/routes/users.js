const express = require('express');
     const jwt = require('jsonwebtoken');
     const User = require('../models/User');
     const router = express.Router();

     router.use((req, res, next) => {
       const token = req.headers.authorization?.split(' ')[1];
       if (!token) return res.status(401).json({ error: 'No token provided' });
       try {
         const decoded = jwt.verify(token, process.env.JWT_SECRET);
         User.findById(decoded.userId).then(user => {
           if (!user) return res.status(404).json({ error: 'User not found' });
           if (user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
           req.userId = decoded.userId;
           next();
         });
       } catch (error) {
         res.status(401).json({ error: 'Invalid token' });
       }
     });

     router.get('/', async (req, res) => {
       try {
         const users = await User.find().select('-password');
         res.json(users);
       } catch (error) {
         res.status(500).json({ error: 'Error fetching users: ' + error.message });
       }
     });

     module.exports = router;