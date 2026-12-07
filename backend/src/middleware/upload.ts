import multer from "multer";
import path from "path";
import fs from "fs";
import { Config } from "../config/index.js";
import { ApiError } from "./errorHandler.js";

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
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf", ".docx", ".doc", ".xlsx", ".csv", ".zip"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, `Unsupported file type: ${ext}. Allowed: ${allowedExtensions.join(", ")}`));
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: Config.upload.maxSizeBytes },
  fileFilter,
});
