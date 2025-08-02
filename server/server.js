require('dotenv').config();
     const express = require('express');
     const mongoose = require('mongoose');
     const cors = require('cors');
     const authRoutes = require('./routes/auth');
     const areasRoutes = require('./routes/areas');
     const usersRoutes = require('./routes/users');
     const bookingsRoutes = require('./routes/bookings');

     const app = express();

     app.use(cors());
     app.use(express.json());

     mongoose.connect('mongodb://localhost:27017/cab_booking', {
       useNewUrlParser: true,
       useUnifiedTopology: true
     }).then(() => console.log('MongoDB connected'))
       .catch(err => console.error('MongoDB connection error:', err));

     app.use('/api/auth', authRoutes);
     app.use('/api/areas', areasRoutes);
     app.use('/api/users', usersRoutes);
     app.use('/api/bookings', bookingsRoutes);

     const PORT = process.env.PORT || 5000;
     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));