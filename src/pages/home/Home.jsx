import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-container">

            <div className="login-card">

                <h1>Hospital Management System</h1>
                <p>Welcome to our hospital</p>

                <h2>Patient Login</h2>

                <form>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        required
                    />

                    <input
                        type="password"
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