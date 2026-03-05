import React from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
    const navigate = useNavigate();

    return (
        <div style={{padding:"20px"}}>
            <h2>Profile</h2>
            <button onClick={() => navigate("/dashboard")}>Back</button>
        </div>
    )
}

export default Profile;