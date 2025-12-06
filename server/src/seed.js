import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import { User } from "./models/User.js";

const users = [
  { name: "Admin", email: "admin@civicfix.com", password: "Admin@123", role: "admin" },
  { name: "Staff One", email: "staff@civicfix.com", password: "Staff@123", role: "staff" },
  { name: "Citizen", email: "citizen@civicfix.com", password: "Citizen@123", role: "citizen", premium: true },
];

const run = async () => {
  await connectDB();
  for (const user of users) {
    const exists = await User.findOne({ email: user.email });
    if (exists) continue;
    const hashed = await bcrypt.hash(user.password, 10);
    await User.create({ ...user, password: hashed });
    console.log(`Created ${user.role}: ${user.email}`);
  }
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
