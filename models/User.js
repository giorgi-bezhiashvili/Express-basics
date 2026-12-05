const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'User name is required'],
            trim: true,
        },
        age: {
            type: Number,
            min: [0, 'Age cannot be negative'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
