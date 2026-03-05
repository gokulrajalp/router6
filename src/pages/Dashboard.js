import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    return (
        <div style={{padding:"20px"}}>
            <h2>Dashboard</h2>
            <button onClick={() => navigate("/profile")}>Profile</button>
        </div>
    )
}

export default Dashboard;