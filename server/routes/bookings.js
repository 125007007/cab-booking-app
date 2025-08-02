const express = require('express');
     const jwt = require('jsonwebtoken');
     const mongoose = require('mongoose');
     const Booking = require('../models/Booking');
     const router = express.Router();

     router.use((req, res, next) => {
       const token = req.headers.authorization?.split(' ')[1];
       if (!token) return res.status(401).json({ error: 'No token provided' });
       try {
         const decoded = jwt.verify(token, process.env.JWT_SECRET);
         req.userId = decoded.userId;
         next();
       } catch (error) {
         res.status(401).json({ error: 'Invalid token' });
       }
     });

     router.post('/', async (req, res) => {
       const { date, time, area } = req.body;
       try {
         // Validate inputs
         if (!date || !time || !area) {
           return res.status(400).json({ error: 'Missing required fields: date, time, or area' });
         }
         if (!mongoose.Types.ObjectId.isValid(area)) {
           return res.status(400).json({ error: 'Invalid area ID' });
         }
         const booking = new Booking({
           user: req.userId,
           area,
           date,
           time
         });
         await booking.save();
         res.status(201).json(booking);
       } catch (error) {
         res.status(400).json({ error: `Error creating booking: ${error.message}` });
       }
     });

     module.exports = router;