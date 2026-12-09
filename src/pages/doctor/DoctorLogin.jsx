
import { Link } from "react-router-dom";

function DoctorLogin() {
    return (
        <div className="login-container">
            <h1>Doctor Login</h1>

            <form>
                <input
                    type="text"
                    placeholder="Doctor ID"
                    required
                />
                <br /><br />

                <input
                    type="password"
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
