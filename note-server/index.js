const express = require('express')
const app = express()
const cors = require("cors");
const port = process.env.PORT || 3001
const dotenv = require("dotenv");
const connectMongo = require('./config/db');
const authRoutes = require("./routes/auth");
const verifyToken = require("./middleware/verifyToken");
const noteRoutes = require("./routes/note");

// require('dotenv').config();

dotenv.config();

connectMongo();


// dotenv.cons

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.get('/', (req, res) => {
    res.send("API is running...........");
});

// app.get("/api/test", verifyToken, (req, res) => {
//     res.json({
//         message: "Protected Route Working",
//         user: req.user
//     })
// })

// // const PORT = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
