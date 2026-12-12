import { Link } from "react-router-dom";
import { useState } from "react";
import "./Home.css";

function Home() {
    const [message, setMessage] = useState(null);

    const handlePatientLogin = async (e) => {
        e.preventDefault();
        setMessage(null);
        const form = e.target;
        const email = form.email.value.trim();
        const password = form.password.value;

        try {
            const res = await fetch("http://localhost:5000/api/patients/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            setMessage({ type: res.ok ? "success" : "error", text: data.message });
        } catch {
            setMessage({ type: "error", text: "Unable to connect to server." });
        }
    };

    return (
        <div className="home-container">

            <div className="login-card">

                <h1>Hospital Management System</h1>
                <p>Welcome to our hospital</p>

                <h2>Patient Login</h2>

                {message && (
                    <p style={{ color: message.type === "success" ? "green" : "red" }}>
                        {message.text}
                    </p>
                )}

                <form onSubmit={handlePatientLogin}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        required
                    />

                    <button type="submit" className="login-btn">
                        Login
                    </button>
                </form>

                <p>
                    New Patient?
                    <Link to="/patient/register"> Register Here</Link>
                </p>

                <hr />

                <h3>Hospital Staff Login</h3>

                <div className="staff-buttons">
                    <Link to="/doctor/login">
                        <button className="doctor-btn">
                            Doctor Login
                        </button>
                    </Link>

                    <Link to="/admin/login">
                        <button className="admin-btn">
                            Admin Login
                        </button>
                    </Link>
                </div>

            </div>

        </div>
    );
}

export default Home;