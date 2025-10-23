"use client";

import { useState, useEffect } from "react";

interface ResumeScore {
  resumeId: string;
  scores: { [skill: string]: number };
}

interface ResumeScoresProps {}

export function ResumeScores({}: ResumeScoresProps) {
  const [scores, setScores] = useState<ResumeScore[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const commonSkills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "SQL",
    "AWS",
    "Docker",
    "Git",
    "Machine Learning",
    "Data Analysis",
    "Project Management",
    "Communication",
    "Leadership",
  ];

  const fetchScores = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skills: selectedSkills }),
      });
      console.log("Sending skills----->>>");
      if (response.ok) {
        const data = await response.json();
        setScores(data);
      }
    } catch (error) {
      console.error("Error fetching scores:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    if (score >= 40) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="space-y-6">
      {/* Skills Selection */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">
          Select Skills to Analyze
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {commonSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`px-3 cursor-pointer py-1 rounded-full text-sm transition-colors ${
                selectedSkills.includes(skill)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200  text-gray-700  hover:bg-gray-300"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>

        <button
          onClick={fetchScores}
          disabled={selectedSkills.length === 0 || isLoading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          {isLoading ? "Analyzing..." : "Analyze Resumes"}
        </button>
      </div>

      {/* Results */}
      {scores.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Analysis Results</h3>
          {scores.map((resume, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">
                {resume.resumeId}
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(resume.scores).map(([skill, score]) => (
                  <div
                    key={skill}
                    className="flex justify-between items-center p-2 bg-white rounded"
                  >
                    <span className="text-sm text-gray-700">{skill}</span>
                    <span
                      className={`px-2 py-1 rounded text-sm font-medium ${getScoreColor(
                        score
                      )}`}
                    >
                      {score}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {scores.length === 0 && !isLoading && (
        <div className="text-center text-gray-500 py-8">
          No analysis results yet. Upload resumes and select skills to analyze.
        </div>
      )}
    </div>
  );
}
