import express from "express";
import Patient from "../models/Patient.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

const router = express.Router();

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// POST /api/patients/register
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, phone, age, sex, fees, password } = req.body;

    if (!fullName || age === undefined || !password) {
      return res.status(400).json({
        message: "Full name, age, and password are required.",
      });
    }

    const trimmedName = String(fullName).trim();
    const numericAge = Number(age);
    const normalizedEmail = email ? String(email).trim().toLowerCase() : undefined;
    const normalizedPhone = phone ? String(phone).trim() : undefined;

    const orConditions = [];
    if (normalizedEmail) {
      orConditions.push({ email: normalizedEmail });
    }
    if (normalizedPhone) {
      orConditions.push({ phone: normalizedPhone });
    }

    const nameAgeMatch = {
      fullName: { $regex: new RegExp(`^${escapeRegex(trimmedName)}$`, "i") },
      age: numericAge,
    };
    if (sex) {
      nameAgeMatch.sex = sex;
    }
    orConditions.push(nameAgeMatch);

    const existingPatient = await Patient.findOne({ $or: orConditions });

    if (existingPatient) {
      return res.status(409).json({
        alreadyRegistered: true,
        message: "You are already registered. Please login.",
        patient: {
          id: existingPatient._id,
          fullName: existingPatient.fullName,
          age: existingPatient.age,
          sex: existingPatient.sex,
          fees: existingPatient.fees,
          isHistoric: existingPatient.isHistoric,
        },
      });
    }

    const newPatient = await Patient.create({
      fullName: trimmedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      age: numericAge,
      sex: sex || undefined,
      fees: fees !== undefined ? Number(fees) : 0,
      password: hashPassword(password),
      isHistoric: false,
      visitCount: 1,
    });

    return res.status(201).json({
      alreadyRegistered: false,
      message: "Patient registered successfully!",
      patient: {
        id: newPatient._id,
        fullName: newPatient.fullName,
        email: newPatient.email,
        phone: newPatient.phone,
        age: newPatient.age,
        sex: newPatient.sex,
        fees: newPatient.fees,
      },
    });
  } catch (error) {
    console.error("Patient registration error:", error);
    return res.status(500).json({ message: "Server error during registration." });
  }
});

// POST /api/patients/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const patient = await Patient.findOne({
      email: String(email).trim().toLowerCase(),
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found. Please register first.",
      });
    }

    if (!patient.password || !verifyPassword(password, patient.password)) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    return res.json({
      message: "Login successful!",
      patient: {
        id: patient._id,
        fullName: patient.fullName,
        email: patient.email,
        phone: patient.phone,
        age: patient.age,
        sex: patient.sex,
        fees: patient.fees,
      },
    });
  } catch (error) {
    console.error("Patient login error:", error);
    return res.status(500).json({ message: "Server error during login." });
  }
});

// GET /api/patients
router.get("/", async (_req, res) => {
  try {
    const patients = await Patient.find({}, "-password").sort({ createdAt: -1 });
    return res.json({ count: patients.length, patients });
  } catch (error) {
    console.error("Fetch patients error:", error);
    return res.status(500).json({ message: "Failed to fetch patients." });
  }
});

export default router;
