import fs from "fs";
import path from "path";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { config } from "../config/index.js";

// define our resume storage path
const __dirname = path.resolve();
const resumesDir = path.join(__dirname, "resumes");

const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
  apiKey: config.openAiApi,
});

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0,
  apiKey: config.openAiApi,
});

export const processResumes = async () => {
  try {
    console.log("Reading resumes from:", resumesDir);

    if (!fs.existsSync(resumesDir)) {
      throw new Error(`Resumes directory does not exist: ${resumesDir}`);
    }

    const resumeFiles = fs
      .readdirSync(resumesDir)
      .filter((f) => f.endsWith(".pdf")); // prevent any other files

    // Chunking data
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 100,
      chunkOverlap: 45,
    });

    const resumes = [];

    for (const file of resumeFiles) {
      const filePath = path.join(resumesDir, file);
      const resumeId = path.basename(file, path.extname(file)); // removes the .pdf in files

      const loader = new PDFLoader(filePath);
      const allPages = await loader.load();
      const chunks = await textSplitter.splitDocuments(allPages);

      // sanitize metadata to avoid Chroma errors
      const docs = chunks.map((chunk) => ({
        ...chunk,
        metadata: {
          resume_id: String(resumeId),
          source: String(filePath),
        },
      }));

      resumes.push({ resumeId, chunks: docs });
    }

    console.log(`Successfully processed ${resumes.length} resumes`);
    return resumes;
  } catch (error) {
    console.error("Error in processResumes:", error);
    throw error;
  }
};

export const evaluateResumes = async (
  resumes: { resumeId: string; chunks: any[] }[],
  queries: string[]
) => {
  const results = [];

  for (const { resumeId, chunks } of resumes) {
    const collectionName = `resume_${resumeId}`;
    let vectorStore;

    try {
      vectorStore = await Chroma.fromDocuments(chunks, embeddings, {
        collectionName,
        url: "http://localhost:8000",
      });
    } catch (err) {
      console.error(` Failed creating vector store for ${resumeId}:`, err);
      continue; // skip this resume, don’t crash entire endpoint
    }

    const skillScores: { [key: string]: number } = {};

    for (const query of queries) {
      try {
        const retrieved = await vectorStore.similaritySearch(query, 8); // fetch top text
        const text = retrieved.map((r) => r.pageContent).join("\n");

        // ask the LLM to rate this resume for this skill only
        const prompt = `
Rate the candidate's experience and skill in "${query}" on a scale from 0 to 100. Be extremely strict,
Base your judgment only on the provided resume excerpts below.
If there is no relevant information, return 0.

Resume excerpts:
${text}

Respond ONLY with a number (0–100). Do not include words or explanation.
`;

        const llmResponse = await llm.invoke(prompt);
        const score = parseFloat(llmResponse.content.toString().trim());
        skillScores[query] = isNaN(score) ? 0 : score;
      } catch (err) {
        console.error(
          `Failed evaluating skill "${query}" for ${resumeId}:`,
          err
        );
        skillScores[query] = 0;
      }
    }

    results.push({ resumeId, scores: skillScores });
  }

  return results;
};
