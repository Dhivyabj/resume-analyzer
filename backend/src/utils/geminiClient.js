import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function analyzeWithGemini(resumeText) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
You are a resume analysis assistant. Given the following resume content, extract the following fields in JSON format:
- Full name (if available)
- Summary of experience
- List of technical skills
- Education details
- Work experience (company, role, duration)

Resume:
"""${resumeText}"""

Respond ONLY in JSON format like:
{
  "name": "John Doe",
  "summary": "Experienced software engineer with 5 years in full-stack development...",
  "skills": ["JavaScript", "React", "Node.js", "SQL"],
  "education": [
    {
      "degree": "B.Tech in Computer Science",
      "institution": "XYZ University",
      "year": "2022"
    }
  ],
  "experience": [
    {
      "company": "ABC Corp",
      "role": "Frontend Developer",
      "duration": "Jan 2023 - Aug 2024"
    }
  ]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Extract JSON block from response
    const jsonStart = responseText.indexOf("{");
    const jsonEnd = responseText.lastIndexOf("}");
    const jsonString = responseText.slice(jsonStart, jsonEnd + 1);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return { error: "Failed to analyze resume content" };
  }
}