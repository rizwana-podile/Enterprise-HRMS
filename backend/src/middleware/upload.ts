import multer from "multer";
import path from "path";
import fs from "fs";
import { Config } from "../config/index.js";
import { ApiError } from "./errorHandler.js";

export const ALLOWED_UPLOAD_EXTENSIONS = [".jpg", ".jpeg", ".png", ".pdf", ".docx", ".doc", ".xlsx", ".csv", ".zip"];

export function sanitizeUploadFieldname(fieldname: string): string {
  const cleaned = String(fieldname || "file").replace(/[^a-zA-Z0-9_-]/g, "");
  return cleaned || "file";
}

export function isAllowedUploadExtension(filename: string): boolean {
  const ext = path.extname(String(filename || "")).toLowerCase();
  return ALLOWED_UPLOAD_EXTENSIONS.includes(ext);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let subfolder = "documents";
    if (file.fieldname === "avatar") subfolder = "avatars";
    else if (file.fieldname === "resume") subfolder = "resumes";
    else if (file.fieldname === "receipt") subfolder = "receipts";

    const targetDir = path.join(Config.upload.uploadDir, subfolder);
    fs.mkdirSync(targetDir, { recursive: true });
    cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeField = sanitizeUploadFieldname(file.fieldname);
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${safeField}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (isAllowedUploadExtension(file.originalname)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, `Unsupported file type: ${ext}. Allowed: ${ALLOWED_UPLOAD_EXTENSIONS.join(", ")}`));
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: Config.upload.maxSizeBytes },
  fileFilter,
});
