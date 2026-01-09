const express = require('express')
const app = express()
const cors = require("cors");
const port = process.env.PORT || 3001
const dotenv = require("dotenv");
const connectMongo = require('./config/db');
const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/note");


dotenv.config();

// Establishes a connection with MongoDB when the server starts
connectMongo();

// Allow requests from frontend
app.use(cors());

// Parses incoming JSON request bodies
app.use(express.json());

// Registers Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.get('/', (req, res) => {
    res.send("API is running...........");
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
