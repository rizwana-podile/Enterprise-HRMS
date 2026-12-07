import { Router, Request, Response } from "express";
import { authenticate } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

router.use(authenticate);

router.post("/single", upload.single("file"), (req: Request, res: Response) => {
  if (!req.file) {
    throw ApiError.badRequest("No file uploaded");
  }
  const fileUrl = `/uploads/${req.file.fieldname === "avatar" ? "avatars" : req.file.fieldname === "resume" ? "resumes" : req.file.fieldname === "receipt" ? "receipts" : "documents"}/${req.file.filename}`;
  res.status(200).json({
    success: true,
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      url: fileUrl,
    },
  });
});

export default router;
