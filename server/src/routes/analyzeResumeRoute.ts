import { Router } from "express";
import {
  processResumes,
  evaluateResumes,
} from "../controllers/analyzeResumeController.js";

import type { Request, Response } from "express";

const router = Router();

router.post("/analyze", async (req: Request, res: Response): Promise<void> => {
  console.log("/analyze endpoint hit");
  console.log("Request body:", req.body);

  try {
    const { skills } = req.body;

    // Validate skills
    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      console.log("Validation failed: no skills provided");
      res
        .status(400)
        .json({ error: "Please provide an array of skills to score" });
      return;
    }

    console.log("Validation passed, starting resume processing...");

    // Process all resumes
    const resumes = await processResumes();

    if (!resumes || resumes.length === 0) {
      res.status(404).json({
        error: "No resumes found to analyze. Please upload PDFs first.",
      });
      return;
    }

    console.log(`Found ${resumes.length} resumes to analyze`);
    console.log("Starting evaluation with skills:", skills);

    // Evaluate resumes with the provided skills
    const results = await evaluateResumes(resumes, skills);

    console.log("Analysis complete, sending results");

    res.json(results);
  } catch (error) {
    console.error("Error scoring resumes:", error);

    res.status(500).json({
      error: "Failed to score resumes",
    });
  }
});

export default router;
