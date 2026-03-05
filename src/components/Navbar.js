import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{padding:"10px", background:"#ed6767"}}>
            <Link to="/login" style={{marginRight:"10px"}}>Login</Link>
            <Link to="/register" style={{marginRight:"10px"}}>Register</Link>
            <Link to="/dashboard" style={{marginRight:"10px"}}>Dashboard</Link>
            <Link to="/profile">Profile</Link>
        </nav>
    )
}

export default Navbar;