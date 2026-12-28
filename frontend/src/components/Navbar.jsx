
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">

                <Link className="navbar-brand" to="/dashboard">
                    Hospital EMR Portal
                </Link>

                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/dashboard">Dashboard</Link>
                    <Link className="nav-link" to="/appointments">Appointments</Link>
                    <Link className="nav-link" to="/reports">Reports</Link>
                    <Link className="nav-link" to="/visits">Visits</Link>
                    <Link className="nav-link" to="/diagnoses">Diagnoses</Link>
                    <Link className="nav-link" to="/prescriptions">Prescriptions</Link>
                    <Link className="nav-link" to="/labreports">Lab Reports</Link>
                    <Link className="nav-link" to="/medical-history">Medical History</Link>

                    {user.role === "Admin" && (
                        <Link className="nav-link" to="/users">
                            Users
                        </Link>
                    )}

                    <button
                        className="btn btn-danger ms-3"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
