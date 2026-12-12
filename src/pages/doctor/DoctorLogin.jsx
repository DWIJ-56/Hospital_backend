
import { Link } from "react-router-dom";
import { useState } from "react";

function DoctorLogin() {
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        const form = e.target;
        const doctorId = form.doctorId.value.trim();
        const password = form.password.value;

        try {
            const res = await fetch("http://localhost:5000/api/doctors/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ doctorId, password }),
            });
            const data = await res.json();
            setMessage({ type: res.ok ? "success" : "error", text: data.message });
        } catch {
            setMessage({ type: "error", text: "Unable to connect to server." });
        }
    };

    return (
        <div className="login-container">
            <h1>Doctor Login</h1>

            {message && (
                <p style={{ color: message.type === "success" ? "green" : "red" }}>
                    {message.text}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="doctorId"
                    placeholder="Doctor ID"
                    required
                />
                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                />
                <br /><br />

                <button type="submit">Login</button>
            </form>

            <p>
                <Link to="/">Back to Home</Link>
            </p>
        </div>
    );
}

export default DoctorLogin;
