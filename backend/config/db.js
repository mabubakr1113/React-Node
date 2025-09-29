import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("");
    console.log("✅ DB connected");
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
    process.exit(1);
  }
};
