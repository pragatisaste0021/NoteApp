import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Notes.css";

const Notes = () => {

    // Use states to store input values
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");            
    const [description, setDescription] = useState("");

    // Hook to navigate between pages
    const navigate = useNavigate();

    // Check if user is already logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if(!token){
            navigate("/");
        }
        else{
            fetchNotes();
        }
    }, []);

    // funtion to fetch all notes of a particular user
    const fetchNotes = async () => {

        try{
            // Call api to fetch all notes   
            const res = await API.get("/notes");
            setNotes(res.data);
            console.log(res.data);
        }
        catch(error){
            alert("Unable to fetch notes");
        }
    }

    // Funtion to create a new note
    const createNote = async (e) => {

        e.preventDefault();

        if(!title || !description){
            alert("All fields are required");
            return;
        }

        try{
            // Call api to create a new note
            await API.post("/notes", {title, description});
            setTitle("");
            setDescription("");
            fetchNotes();
        }
        catch(error){
            alert("Error creating note");
        }
    }

    // Function to delete a note     
    const deleteNote = async (id) => {

        try{
            // Call api to delete a note
            await API.delete(`/notes/${id}`);
            fetchNotes();
        }
        catch(error){
            alert("Error deleting note");
        }
    }

    // Do the logout process
    const logout = () => {
        localStorage.removeItem("token");

        // Redirect to login page
        navigate("/");
    }

    return(

        <div className="dashboard">

            <div className="header">

                <h2>Notes Dashboard</h2>

                <button className="logout-btn" onClick={logout}>Logout</button>

            </div>

            {/* Adding a note */}
            <div className="add-note">

                <h3>Add a Note</h3>

                <form onSubmit={createNote}>

                <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required/>
                <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required/>
                <button type="submit" className="add-btn">Add Note</button>
                </form>
            </div>

            <hr />

            {/* Showing all notes to user */}
           
           <div className="notes-section">

            <h3 style={{textAlign:"center"}}>My Notes</h3>

             {
                notes.length === 0 ?(<p className="empty-text">No Notes Yet. Add Your First Note.</p>) : (
                    
                    <ul className="notes-list">

                        {
                            notes.map((note) => (
                                <li key={note._id} className="note-item">
                                    <b>{note.title}</b>
                                    <p>{note.description}</p>
                                    <button onClick={() => deleteNote(note._id)} className="delete-btn">Delete</button>
                                </li>
                            ))
                        }
                    </ul>
                )
             }

           </div>
        </div>
    )
}

export default Notes;