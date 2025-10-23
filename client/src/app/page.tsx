import { ResumeUploader } from "../components/ResumeUploader";
import { ResumeScores } from "../components/ResumeScores";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Resume Score Analyzer
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload resumes and get AI-powered scoring based on specific skills
            and requirements. Our system analyzes resumes using advanced NLP and
            provides detailed insights.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Upload Resumes
              </h2>
              <ResumeUploader />
            </div>

            {/* Results Section */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Analysis Results
              </h2>
              <ResumeScores />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
