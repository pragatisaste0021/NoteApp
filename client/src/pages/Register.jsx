import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {

    // States to store input values
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const navigate = useNavigate();

    // Handles from submission for Registration
    const handleSubmit = async (e) => {

        e.preventDefault();

        try{
            // Calls register api for doing registration
            await API.post("/auth/register", {email, password});

            // Redirects to login page after doing resgistration
            navigate("/");
        }
        catch(error){
            // Show error message if registration fails
            alert(error.response?.data?.message || "Registration Failed");
        }
    }

    return(
        <div className="container">

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required/>

                <button type="submit" className="primary-btn">Register</button>
            </form>

            <p>Already have an account?<a href="/">Login</a></p>
        </div>
    )
}

export default Register;