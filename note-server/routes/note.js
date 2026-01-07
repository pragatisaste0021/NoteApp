const express = require("express");
const Note = require("../model/Note");
const verifyToken = require("../middleware/verifyToken");
const { verify } = require("jsonwebtoken");

const router = express.Router();

router.post("/", verifyToken, async (req, res) => {

    try{

        const {title, description} = req.body;

        if(!title || !description){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const note = await Note.create({
            title, description,
            user_reference: req.user.id
        });

        return res.status(201).json(note);
    }
    catch(error){

        return res.status(500).json({
            message: "Server Error"
        })
    }
});

router.get("/", verifyToken, async (req, res) => {

    try{

        const notes = await Note.find({user_reference: req.user.id});
        res.json(notes);
    }
    catch(error){

        return res.status(500).json({
            message: "Server Error"
        });
    }
});

router.delete("/:id", verifyToken, async (req, res) => {

    try{

        const noteId = req.params.id;

        const note = await Note.findById(noteId);

        // Find Note
        if(!note){
            return res.status(404).json({message: "Note Not Found"});
        }

        // Check Ownership

        if(note.user_reference.toString() !== req.user.id){
            return res.status(403).json({
                message: "Not Authorized to delete this note"
            });
        }

        await Note.deleteOne();

        res.status(200).json({
            message: "Note deleted successfully"
        });

    }
    catch(error){

        console.log(error.message);

        return res.status(500).json({
            message: "Server Error"
        });
    }
})

module.exports = router;