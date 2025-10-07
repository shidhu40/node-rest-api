const mongoose = require('mongoose');
const userSchema = {
    first_name:{
        type: String,
        default: null,
    },
    last_name:{
        type: String,
        default: null,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    username:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    }
}

module.exports = mongoose.model('User', userSchema);