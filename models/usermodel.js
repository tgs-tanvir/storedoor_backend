const mongoose = require('../database/connect');

const usermodel = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    pwd: {
        type: String,
        required: true
    }
});

const user = mongoose.model('user', usermodel);

module.exports = user;