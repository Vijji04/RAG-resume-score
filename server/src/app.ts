import express from "express";
import cors from "cors";
import analyzeResumeRoute from "./routes/analyzeResumeRoute.js";
import getResumeRoute from "./routes/getResumesRoute.js";
const app = express();

app.use(cors());
app.use(express.json());

console.log("Registering routes...");
app.use("/api", analyzeResumeRoute);
app.use("/api", getResumeRoute);
console.log("Routes registered");

app.get("/", (req, res) => {
  res.send("Hello from Server");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy" });
});

export default app;
