import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120,
    },
    ageDisplay: {
      type: String,
      trim: true,
    },
    sex: {
      type: String,
      enum: ["M", "F", "Other"],
    },
    fees: {
      type: Number,
      default: 0,
      min: 0,
    },
    address: {
      type: String,
      trim: true,
    },
    doctorName: {
      type: String,
      trim: true,
    },
    paymentMode: {
      type: String,
      enum: ["Cash", "Online"],
      default: "Cash",
    },
    visitDate: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
    },
    isHistoric: {
      type: Boolean,
      default: false,
    },
    visitCount: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

patientSchema.index({ fullName: 1, age: 1 });

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
