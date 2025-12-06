import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import { User } from "./models/User.js";
import { Issue } from "./models/Issue.js";
import { addTimelineEntry } from "./utils/timeline.js";

const seedUsers = async () => {
  const defaults = [
    { name: "Admin", email: "admin@civicfix.com", password: "Admin@123", role: "admin" },
    { name: "Staff One", email: "staff@civicfix.com", password: "Staff@123", role: "staff" },
    { name: "Citizen", email: "citizen@civicfix.com", password: "Citizen@123", role: "citizen", premium: true },
  ];

  for (const user of defaults) {
    const exists = await User.findOne({ email: user.email });
    if (exists) continue;
    const hashed = await bcrypt.hash(user.password, 10);
    await User.create({ ...user, password: hashed });
    console.log(`Created user: ${user.email}`);
  }
};

const sampleIssues = [
  {
    title: "Broken streetlight near park",
    description: "Streetlight has been out for 2 weeks near central park entrance.",
    category: "streetlight",
    priority: "normal",
    status: "pending",
    location: { address: "Central Park Gate" },
    photos: ["https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80"],
  },
  {
    title: "Major pothole on Main St",
    description: "Deep pothole damaging cars on Main Street intersection.",
    category: "pothole",
    priority: "high",
    status: "in-progress",
    location: { address: "Main St & 3rd" },
    photos: ["https://images.unsplash.com/photo-1506377872008-6645d9d29ef6?auto=format&fit=crop&w=800&q=80"],
  },
  {
    title: "Water leakage near school",
    description: "Continuous water leakage creating slippery sidewalk.",
    category: "water",
    priority: "normal",
    status: "resolved",
    location: { address: "5th Ave School" },
    photos: ["https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"],
  },
  {
    title: "Garbage overflow at market",
    description: "Bins overflowing, needs immediate cleanup.",
    category: "garbage",
    priority: "high",
    status: "in-progress",
    location: { address: "Central Market" },
    photos: ["https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80"],
  },
];

const run = async () => {
  await connectDB();
  await seedUsers();

  const citizen = await User.findOne({ email: "citizen@civicfix.com" });
  const admin = await User.findOne({ email: "admin@civicfix.com" });
  const staff = await User.findOne({ email: "staff@civicfix.com" });

  if (!citizen || !admin || !staff) {
    console.log("Required seed users missing. Please run base seed first.");
    process.exit(1);
  }

  for (const payload of sampleIssues) {
    const exists = await Issue.findOne({ title: payload.title });
    if (exists) continue;
    const issue = await Issue.create({ ...payload, createdBy: citizen._id, assignedTo: staff._id });

    await addTimelineEntry({ issueId: issue._id, status: issue.status, message: "Issue reported by citizen", user: { id: citizen._id, role: "citizen" } });
    await addTimelineEntry({ issueId: issue._id, status: issue.status, message: `Issue assigned to staff: ${staff.name}`, user: { id: admin._id, role: "admin" } });

    if (issue.status !== "pending") {
      await addTimelineEntry({ issueId: issue._id, status: issue.status, message: `Status set to ${issue.status}`, user: { id: staff._id, role: "staff" } });
    }

    console.log(`Created issue: ${issue.title}`);
  }

  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
