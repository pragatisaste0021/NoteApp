import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {

    // States to store input values
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Hook used to navigate between pages
    const navigate = useNavigate();

    // Handles from submission for login 
    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            // Call login api with email and password
            const res = await API.post("/auth/login", {email, password});

            // Store JWT Token in localstorage 
            localStorage.setItem("token", res.data.token);

            // Redirects to note dashboard
            navigate("/notes");
        }
        catch(error){
            // Show error message if login fails  
            alert(error.response?.data?.message || "Login Failed" );
        }
    }

    // Check if user is already logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if(token){
            // Redirects to notes if token exists
            navigate("/notes");
        }
    }, []);

    return(

        <div className="container">

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
                
                <button type="submit" className="primary-btn">Login</button>
            </form>

            <p>New User?<a href="/register"> Register Here</a></p>
        </div>
    );

}

export default Login;