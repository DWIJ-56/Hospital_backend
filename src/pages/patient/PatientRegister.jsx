import { Link } from "react-router-dom";

function PatientRegister() {
    return (
        <div>
            <h1>Patient Registration</h1>

            <form>
                {/* Full Name */}
                <input
                    type="text"
                    placeholder="Full Name"
                    required
                />
                <br /><br />

                {/* Email */}
                <input
                    type="email"
                    placeholder="Email"
                    required
                />
                <br /><br />

                {/* Phone Number */}
                <input
                    type="tel"
                    placeholder="Phone Number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    minLength="10"
                    required
                />
                <br /><br />

                {/* Age */}
                <input
                    type="number"
                    placeholder="Age"
                    min="1"
                    max="120"
                    required
                />
                <br /><br />

                

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    minLength="8"
                    required
                />
                <br /><br />

                <button type="submit">Register</button>
            </form>

            <p>
                Already registered?
                <Link to="/"> Login</Link>
            </p>
        </div>
    );
}

export default PatientRegister;