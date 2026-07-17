require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

async function seed() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("Connected to DB");

  const email = process.env.ADMIN_EMAIL || "kirtishinde3520@gmail.com";
  const password = process.env.ADMIN_PASSWORD || "kirti@4996";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. Let's reset the password just in case.`);
    existing.password = await bcrypt.hash(password, 10);
    await existing.save();
    console.log("Password reset successful.");
  } else {
    console.log(`Creating admin ${email}...`);
    const hashedPassword = await bcrypt.hash(password, 10);
    await Admin.create({ email, password: hashedPassword });
    console.log("Admin created successfully.");
  }

  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
