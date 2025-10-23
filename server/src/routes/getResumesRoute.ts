import { Router } from "express";
import multer from "multer";

import type { Request, Response } from "express";
import { getResumes } from "../controllers/getResumesController.js";

const router = Router();

const uploadConfig = getResumes();
const upload = multer(uploadConfig);

router.post(
  "/upload",
  upload.array("resumes"),
  (req: Request, res: Response) => {
    try {
      console.debug("Resume Route is working fine");
      res.send("resume uploaded");
    } catch (error) {
      console.log("Error", error);
    }
  }
);

export default router;
