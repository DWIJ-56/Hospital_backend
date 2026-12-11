import express from "express";
import Admin from "../models/Admin.js";
import { verifyPassword } from "../utils/password.js";

const router = express.Router();

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required." });
    }

    const admin = await Admin.findOne({ username: String(username).trim() });
    if (!admin || !verifyPassword(password, admin.password)) {
      return res.status(401).json({ message: "Invalid admin username or password." });
    }

    return res.json({
      message: "Admin login successful!",
      admin: {
        id: admin._id,
        username: admin.username,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Server error during admin login." });
  }
});

export default router;
