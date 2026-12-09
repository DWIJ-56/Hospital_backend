
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import PatientRegister from "./pages/patient/PatientRegister";
import DoctorLogin from "./pages/doctor/DoctorLogin";
import AdminLogin from "./pages/admin/AdminLogin";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/patient/register"
                    element={<PatientRegister />}
                />

                <Route
                    path="/doctor/login"
                    element={<DoctorLogin />}
                />

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
