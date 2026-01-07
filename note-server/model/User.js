const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({

    email : {
        type: String,
        required: true, 
        unique: true, 
        trim: true, 
        minLength: 3
    },

    password: {
        type: String,
        required: true
    }
});

// Hash Password before saving into database

userSchema.pre("save", async function(next) {
    
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

const User = mongoose.model("User", userSchema);

module.exports = User; 