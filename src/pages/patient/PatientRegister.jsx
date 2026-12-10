
import { Link } from "react-router-dom";
import { useState } from "react";

function PatientRegister() {

    const [errors, setErrors] = useState({});

    // Regular Expressions
    const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;

        const name = form.fullName.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const age = Number(form.age.value);
        const password = form.password.value;

        let newErrors = {};

        // Name Validation
        if (!nameRegex.test(name)) {
            newErrors.name = "Enter a valid name (letters only).";
        }

        // Email Validation
        if (!emailRegex.test(email)) {
            newErrors.email = "Enter a valid email address.";
        }

        // Phone Validation
        if (!phoneRegex.test(phone)) {
            newErrors.phone = "Phone number must contain exactly 10 digits.";
        }

        // Age Validation
        if (!Number.isInteger(age) || age < 1 || age > 120) {
            newErrors.age = "Age must be between 1 and 120.";
        }

        // Password Validation
        if (!passwordRegex.test(password)) {
            newErrors.password =
                "Password must contain 8 characters, uppercase, lowercase, number and special character.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Patient registration details are valid!");
            form.reset();
        }
    };

    return (
        <div>
            <h1>Patient Registration</h1>

            <form onSubmit={handleSubmit} noValidate>

                {/* Full Name */}
                <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    required
                />
                {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
                <br />

                {/* Email */}
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                />
                {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
                <br />

                {/* Phone Number */}
                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    maxLength="10"
                    required
                />
                {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
                <br />

                {/* Age */}
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    min="1"
                    max="120"
                    required
                />
                {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
                <br />

                {/* Password */}
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                />
                {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
                <br />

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
