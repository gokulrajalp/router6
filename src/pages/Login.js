import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    return (
        <div style={{padding:"20px"}}>
            <h2>Login Page</h2>
            <input type="text" placeholder="Username" style={{display:"block", marginBottom:"10px"}}/>
            <input type="password" placeholder="Password" style={{display:"block", marginBottom:"10px"}}/>
            <button onClick={() => navigate("/dashboard")}>Login</button>
        </div>
    )
}

export default Login;