import multer from "multer";
import path from "path";

export const getResumes = () => {
  try {
    const storage = multer.diskStorage({
      destination: (req, file, cb) => {
        const resumesPath = path.join(path.resolve(), "resumes");
        cb(null, resumesPath);
      },
      filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
      },
    });
    const upload = { storage: storage };

    return upload;
  } catch (error) {
    console.log("Error creating multer storage", error);
    throw error;
  }
};
