const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// Creating New User
const createUser = async (req, res) => {
    
    try{
    
        const {email, password} = req.body;

        console.log(email, password);

        if(!email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({message: "User already exists"});
        }

        console.log("Before Create");

        const user = await User.create({email, password});

        console.log("After Create ", user);

        res.status(200).json({
            message: "User Registered Successfully",
            userId: user._id
        })
        console.log("User Saved");
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message: "Server Error"});
    }
}

// Do Login 

const loginUser = async(req, res) => {

    try{
    
            const {email, password} = req.body;
    
            if(!email || !password){
                return res.status(400).json({message: "All fields are required"});
            }
    
            const user = await User.findOne({email});
    
            if(!user){
                return res.status(400).json({message: "Email or password is incorrect"});
            }
    
            const isMatch = await bcrypt.compare(password, user.password);
    
            if(!isMatch){
                return res.status(400).json({message: "Email or password is incorrect"});
            }
    
            const token = jwt.sign({
                id: user._id
            },   process.env.JWT_SECRET_KEY, {expiresIn: "1d"});
    
            return res.status(200).json({
                message: "Logged in successfully", token
            });
        }
        catch(error){
            console.log(error.message);
            return res.status(500).json({
                message: "Server Error"
            })
        }
}

module.exports = {createUser, loginUser};