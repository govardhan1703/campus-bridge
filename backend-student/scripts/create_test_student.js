import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Student from "../src/models/studentSchema.js";

const MONGODB_URL =
  "mongodb+srv://bandikarthik75:CWYFeZTCRe0sZgRQ@cluster0.aeqdj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const TEST_EMAIL = "govardhanreddy0317@gmail.com";
const TEST_PASSWORD = "Gova@123";

async function main() {
  try {
    await mongoose.connect(MONGODB_URL, { dbName: "test" });
    console.log("Connected to MongoDB");

    const hashed = await bcrypt.hash(TEST_PASSWORD, 10);

    const existing = await Student.findOne({ email: TEST_EMAIL });
    if (existing) {
      existing.password = hashed;
      await existing.save();
      console.log(`Updated password for existing student: ${TEST_EMAIL}`);
    } else {
      const newStudent = new Student({
        name: "Govardhan Reddy",
        email: TEST_EMAIL,
        password: hashed,
      });
      await newStudent.save();
      console.log(`Created new student: ${TEST_EMAIL}`);
    }

    await mongoose.disconnect();
    console.log("Done.");
  } catch (err) {
    console.error("Error creating test student:", err);
    process.exit(1);
  }
}

main();
