import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Patient from "./models/Patient.js";
import Doctor from "./models/Doctor.js";
import Admin from "./models/Admin.js";
import { historicPatients } from "./data/historicPatients.js";
import { hashPassword } from "./utils/password.js";

dotenv.config();

async function seed() {
  await connectDB();

  let insertedPatients = 0;
  let skippedPatients = 0;

  for (const record of historicPatients) {
    const existing = await Patient.findOne({
      fullName: { $regex: new RegExp(`^${record.fullName}$`, "i") },
      age: record.age,
      sex: record.sex,
    });

    if (existing) {
      skippedPatients++;
      continue;
    }

    await Patient.create({
      ...record,
      isHistoric: true,
      visitCount: 1,
    });
    insertedPatients++;
  }

  const defaultDoctors = [
    {
      doctorId: "DOC-MALLEWAR",
      name: "Dr. Mallewar Sir",
      specialization: "General Medicine",
      password: hashPassword("Doctor@123"),
    },
    {
      doctorId: "DOC-AWCHAT",
      name: "Dr. Awchat Sir",
      specialization: "General Medicine",
      password: hashPassword("Doctor@123"),
    },
  ];

  for (const doc of defaultDoctors) {
    await Doctor.updateOne(
      { doctorId: doc.doctorId },
      { $set: doc },
      { upsert: true }
    );
  }

  await Admin.updateOne(
    { username: "admin" },
    {
      $set: {
        username: "admin",
        password: hashPassword("Admin@123"),
      },
    },
    { upsert: true }
  );

  console.log(
    `Seed complete: ${insertedPatients} historic patients inserted, ${skippedPatients} already existed.`
  );
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
