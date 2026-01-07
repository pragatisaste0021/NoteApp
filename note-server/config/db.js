const mongoose = require("mongoose");

const connectMongo = async() => {

    try{
        await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.aycmnpo.mongodb.net/noteappdb?appName=Cluster0`);
        console.log("MongoDB connected successfully");
    }
    catch(error){
        console.log("MongoDB connection failed....", error.message);
    }
}

module.exports = connectMongo;
