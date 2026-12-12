import express from "express";
import Doctor from "../models/Doctor.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

const router = express.Router();

// POST /api/doctors/login
router.post("/login", async (req, res) => {
  try {
    const { doctorId, password } = req.body;

    if (!doctorId || !password) {
      return res.status(400).json({ message: "Doctor ID and password are required." });
    }

    const doctor = await Doctor.findOne({ doctorId: String(doctorId).trim() });
    if (!doctor || !verifyPassword(password, doctor.password)) {
      return res.status(401).json({ message: "Invalid Doctor ID or password." });
    }

    return res.json({
      message: "Doctor login successful!",
      doctor: {
        id: doctor._id,
        doctorId: doctor.doctorId,
        name: doctor.name,
        specialization: doctor.specialization,
      },
    });
  } catch (error) {
    console.error("Doctor login error:", error);
    return res.status(500).json({ message: "Server error during doctor login." });
  }
});

// POST /api/doctors/register
router.post("/register", async (req, res) => {
  try {
    const { doctorId, name, specialization, password } = req.body;

    if (!doctorId || !name || !password) {
      return res.status(400).json({ message: "Doctor ID, name, and password are required." });
    }

    const existing = await Doctor.findOne({ doctorId: String(doctorId).trim() });
    if (existing) {
      return res.status(409).json({ message: "Doctor ID already exists." });
    }

    const doctor = await Doctor.create({
      doctorId: String(doctorId).trim(),
      name: String(name).trim(),
      specialization: specialization ? String(specialization).trim() : "General",
      password: hashPassword(password),
    });

    return res.status(201).json({
      message: "Doctor registered successfully!",
      doctor: {
        id: doctor._id,
        doctorId: doctor.doctorId,
        name: doctor.name,
        specialization: doctor.specialization,
      },
    });
  } catch (error) {
    console.error("Doctor register error:", error);
    return res.status(500).json({ message: "Server error during doctor registration." });
  }
});

export default router;
