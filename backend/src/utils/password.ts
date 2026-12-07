import bcrypt from "bcryptjs";
import { Config } from "../config/index.js";

export async function hashPassword(plainText: string): Promise<string> {
  const salt = await bcrypt.genSalt(Config.bcrypt.saltRounds);
  return bcrypt.hash(plainText, salt);
}

export async function comparePassword(plainText: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plainText, hashed);
}
