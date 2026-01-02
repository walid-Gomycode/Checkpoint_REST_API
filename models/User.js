const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,   
        required: true,
        trim: true,
    },
    email: {  
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    phone: Number,   

}, { timestamps: true });  // timestamps : date de creation et de modification

const User = mongoose.model('CollectionUser', userSchema);

module.exports = User;