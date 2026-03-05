import React from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    return (
        <div style={{padding:"20px"}}>
            <h2>Register Page</h2>
            <input type="text" placeholder="Username" style={{display:"block", marginBottom:"10px"}}/>
            <input type="password" placeholder="Password" style={{display:"block", marginBottom:"10px"}}/>
            <button onClick={() => navigate("/dashboard")}>Register</button>
        </div>
    )
}

export default Register;