const express = require("express");
const userController = require("../controllers/UserController"); 

const router = express.Router();

router.post("/register", userController.createUser);

router.post("/login", userController.loginUser);

module.exports = router;

