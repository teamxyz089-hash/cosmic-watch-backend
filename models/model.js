const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    wishlist: [{
        id: String,
        name: String,
        diameter_m: Number,
        hazardous: Boolean,
        closest_approach_date: String,
        closest_approach_km: Number,
        nasa_jpl_url: String,
        riskLevel: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
