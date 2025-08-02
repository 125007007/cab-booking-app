const mongoose = require('mongoose');

     const userSchema = new mongoose.Schema({
       name: { type: String, required: true },
       email: { type: String, required: true, unique: true },
       phoneNumber: { type: String, required: true },
       address: { type: String, required: false },
       password: { type: String, required: true },
       role: { type: String, default: 'user' }
     });

     module.exports = mongoose.model('User', userSchema);