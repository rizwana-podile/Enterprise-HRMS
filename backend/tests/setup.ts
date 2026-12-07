import { beforeAll, afterAll } from "vitest";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

beforeAll(async () => {
  await connectDatabase();
});

afterAll(async () => {
  await disconnectDatabase();
});
