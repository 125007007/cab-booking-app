const express = require('express');
     const jwt = require('jsonwebtoken');
     const Area = require('../models/Area');
     const User = require('../models/User');
     const router = express.Router();

     // Middleware for admin-only routes
     const adminAuth = (req, res, next) => {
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
     };

     // Public: Get all areas
     router.get('/', async (req, res) => {
       try {
         const areas = await Area.find();
         res.json(areas);
       } catch (error) {
         res.status(500).json({ error: 'Error fetching areas: ' + error.message });
       }
     });

     // Admin-only: Create a new area
     router.post('/', adminAuth, async (req, res) => {
       const { name } = req.body;
       try {
         const area = new Area({ name });
         await area.save();
         res.status(201).json(area);
       } catch (error) {
         res.status(400).json({ error: 'Error creating area: ' + error.message });
       }
     });

     module.exports = router;