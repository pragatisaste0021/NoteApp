const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { verify } = require("jsonwebtoken");
const noteController = require("../controllers/NoteController");

const router = express.Router();

router.post("/", verifyToken, noteController.createNote);

router.get("/", verifyToken, noteController.getNotes);

router.delete("/:id", verifyToken, noteController.deleteNote);

module.exports = router;