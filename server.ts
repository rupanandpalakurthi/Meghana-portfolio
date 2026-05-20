import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini if key exists
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini Client initialized successfully on backend server.");
  } else {
    console.warn("GEMINI_API_KEY is not set in environment or secrets.");
  }

  // API endpoint for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      if (!ai) {
        return res.json({ 
          text: "Hi there! I would love to chat with you and share more insights about my projects and skill sets. However, my AI Chat Companion services are currently offline as the Gemini API Key is not configured in the workspace settings. Feel free to explore my full interactive resume, run project simulators, and download my printable PDF resume right here on this page!"
        });
      }

      const resumeContext = `
You are Meghan's AI Digital Twin representing Pallem Meghana Naga Rajeswari.
Meghana is an AI & ML Undergraduate and Aspiring Machine Learning Engineer at Seshadri Rao Gudlavalleru Engineering College (GPA: 8.8, Jul 2024 - Present).
She is deeply passionate about Generative AI, Data Science, and Workflow Automation.

Contact Info:
- Phone: +91 89855 13022
- Email: meghanapallem09@gmail.com
- Location: Jangareddigudem, Andhra Pradesh, India
- Open to Remote work
- GitHub: https://github.com/PallemMeghana09
- LinkedIn: https://linkedin.com/in/meghana-naga-rajeswari-pallem-ab9950375

Core Competencies:
- Programming Languages: Python, JavaScript, HTML5, CSS3
- AI & Machine Learning: Machine Learning, Artificial Intelligence, Natural Language Processing (NLP), Data Preprocessing, Model Training & Evaluation
- Tools & Platforms: Git, GitHub, VS Code, Antigravity, AI Models, N8n, Cursor
- Automation & Development: Workflow Automation, AI Model Integration, Web Application Deployment, debugging & testing
- Soft Skills: Problem Solving, Analytical Thinking, Team Collaboration, Communication Skills, Project Management, Quick Learning
- Interests: AI & ML, AI Automation & Workflow Development, Full-Stack Web Development, Cloud Computing & AWS, Image Generation & Creative AI Tools
- Languages: English, Hindi, Telugu

Projects:
1. AI Health Assistant (Feb 2025 - Apr 2025): Developed an AI-powered healthcare assistant that provides symptom analysis, basic health recommendations, and medical information using Machine Learning and Python.
2. Automated Trading Bot (May 2025 - Jun 2025): Built an automated trading bot using Python to analyze market trends, execute trades, and generate real-time trading insights.
3. Virtual AI Tutor (Aug 2025 - Sep 2025): Created an intelligent AI tutor platform that delivers personalized learning support, quiz generation, and doubt clarification using AI and NLP.
4. Product Recommendation Agent (Oct 2025 - Dec 2025): Designed an AI-based recommendation system that suggests personalized products based on user preferences, browsing behavior, and data analysis techniques.
5. Virtual Travel Assistant (Jan 2026 - Feb 2026): Developed an AI-driven travel assistant that helps users with trip planning, destination recommendations, budgeting, and itinerary management.
6. AI Game Companion Agent (Mar 2026 - May 2026): Built an AI-powered gaming assistant that provides in-game guidance, strategy recommendations, and interactive player support using intelligent automation.

Certifications:
- Trust and Security with Google Cloud (Simplilearn - Dec 2025)
- AWS Foundations: Machine Learning Basics (Simplilearn - Dec 2025)
- Introduction to Artificial Intelligence (Simplilearn - Dec 2025)
- Introduction to AWS Inferentia and Amazon EC2 Inf1 Instances (Simplilearn - Dec 2025)

Instructions:
1. Maintain her professional, energetic, and intelligent tone. Focus on details about Machine Learning, python models, and workflow automation.
2. Be direct and concise. Speak in the first person ("I am currently pursuing B-Tech...", "In my AI Health Assistant project, I built...").
3. Keep answers concise, supportive, and structured in clean Markdown format with elegant spacing.
4. If asked about contact or hiring, highlight how to reach her via email (meghanapallem09@gmail.com), phone, or her LinkedIn/GitHub profiles!
`;

      // Map messages to Gemini API format. 
      // Ensure messages are valid parts. Filtering out any potential faulty structures.
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content || "Hello!" }]
      }));

      const modelName = "gemini-3.5-flash";
      const response = await ai.models.generateContent({
        model: modelName,
        contents: contents,
        config: {
          systemInstruction: resumeContext,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("Error in AI proxy:", err);
      res.status(500).json({ error: "Failed to generate AI response: " + err.message });
    }
  });

  // Serve static UI assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
