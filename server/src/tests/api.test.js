import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../app.js";
import { User } from "../models/User.js";
import { Issue } from "../models/Issue.js";
import { config } from "../config/env.js";

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  const uri = mongo.getUri();
  await mongoose.connect(uri);
});

afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

const signupUser = async (email) => {
  const res = await request(app)
    .post("/api/auth/signup")
    .send({ name: "Test User", email, password: "Password1" });
  const cookie = res.headers["set-cookie"]?.find((c) => c.startsWith(`${config.cookieName}=`));
  return { res, cookie };
};

describe("Auth flow", () => {
  it("signs up and sets auth cookie", async () => {
    const { res, cookie } = await signupUser("test@example.com");
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(cookie).toBeTruthy();
    expect(res.body.user.email).toBe("test@example.com");
  });
});

describe("Issues and upvotes", () => {
  it("allows issue creation and blocks self-upvote", async () => {
    const { cookie } = await signupUser("owner@example.com");

    const createRes = await request(app)
      .post("/api/issues")
      .set("Cookie", cookie)
      .send({
        title: "Broken streetlight",
        description: "Light is out on 5th Ave",
        category: "streetlight",
        location: { address: "5th Ave" },
      });

    expect(createRes.status).toBe(201);
    const issueId = createRes.body.data._id;

    const upvoteRes = await request(app)
      .post(`/api/issues/${issueId}/upvote`)
      .set("Cookie", cookie)
      .send();

    expect(upvoteRes.status).toBe(400);
    expect(upvoteRes.body.message).toMatch(/cannot upvote your own issue/i);
  });

  it("allows single upvote from another user and prevents duplicates", async () => {
    const { cookie: ownerCookie } = await signupUser("owner2@example.com");
    const createRes = await request(app)
      .post("/api/issues")
      .set("Cookie", ownerCookie)
      .send({
        title: "Pothole on Main",
        description: "Large pothole causing damage",
        category: "pothole",
      });
    const issueId = createRes.body.data._id;

    const { cookie: voterCookie } = await signupUser("voter@example.com");

    const upvote1 = await request(app)
      .post(`/api/issues/${issueId}/upvote`)
      .set("Cookie", voterCookie)
      .send();
    expect(upvote1.status).toBe(200);
    expect(upvote1.body.upvoteCount).toBe(1);

    const upvote2 = await request(app)
      .post(`/api/issues/${issueId}/upvote`)
      .set("Cookie", voterCookie)
      .send();
    expect(upvote2.status).toBe(400);
    expect(upvote2.body.message).toMatch(/already upvoted/i);
  });
});
