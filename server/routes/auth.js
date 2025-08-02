const express = require('express');
     const jwt = require('jsonwebtoken');
     const User = require('../models/User');
     const router = express.Router();

     router.post('/signup', async (req, res) => {
       const { name, email, phoneNumber, address, password } = req.body;
       try {
         if (!process.env.JWT_SECRET) {
           throw new Error('JWT_SECRET is not defined');
         }
         const user = new User({ name, email, phoneNumber, address, password });
         await user.save();
         const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
         res.status(201).json({ token });
       } catch (error) {
         console.error('Signup error:', error);
         res.status(400).json({ error: 'Error signing up: ' + error.message });
       }
     });

     router.post('/login', async (req, res) => {
       const { email, password } = req.body;
       try {
         if (!process.env.JWT_SECRET) {
           throw new Error('JWT_SECRET is not defined');
         }
         const user = await User.findOne({ email });
         if (!user) {
           return res.status(401).json({ error: 'Invalid email or password' });
         }
         if (user.password !== password) {
           return res.status(401).json({ error: 'Invalid email or password' });
         }
         const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
         res.json({ token });
       } catch (error) {
         console.error('Login error:', error);
         res.status(500).json({ error: 'Error logging in: ' + error.message });
       }
     });

     router.get('/me', async (req, res) => {
       const token = req.headers.authorization?.split(' ')[1];
       if (!token) return res.status(401).json({ error: 'No token provided' });
       try {
         if (!process.env.JWT_SECRET) {
           throw new Error('JWT_SECRET is not defined');
         }
         const decoded = jwt.verify(token, process.env.JWT_SECRET);
         const user = await User.findById(decoded.userId).select('-password');
         if (!user) return res.status(404).json({ error: 'User not found' });
         res.json(user);
       } catch (error) {
         console.error('Auth/me error:', error);
         res.status(401).json({ error: 'Invalid token' });
       }
     });

     module.exports = router;