import express from "express";
import dotenv from "dotenv";
import Anthrpoic from "@anthropic-ai/sdk";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

const anthropicClient = new Anthrpoic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ai-agent",
    timeStamp: new Date().toISOString(),
  });
});

app.post("/generate", async (req, res) => {
  const { jobDescription, keywords, relevantCV } = req.body;

  if (!jobDescription || !keywords || !relevantCV) {
    return res
      .status(400)
      .json({ error: "jobDescription, keywords and relevantCV are required" });
  }

  try {
    const cvContext = relevantCV
      .map(
        (chunk: any) => `Section: ${chunk.section}\nContent: ${chunk.content}`,
      )
      .join("\n\n");

    const prompt = `You are an expert CV writer and career coach.

                        Here is a job description: ${jobDescription}

                        Here are the most relevant parts of the candidate's CV: ${cvContext}

                        Keywords the job is looking for: ${keywords.join(", ")}

                        Please provide:
                        1. A tailored CV summary (3-4 sentences) that speaks directly to this job
                        2. Key skills to highlight for this specific role
                        3. A short personalised cover letter paragraph (4-5 sentences)

                        Format your response as JSON with these exact keys:
                        {
                            "cvSummary": "...",
                            "skillsToHighlight": ["...", "..."],
                            "coverLetter": "..."
                        }
                    `;

    console.log("Calling Claude API...");

    const message = await anthropicClient.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });
    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    const cleanJson = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(cleanJson);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("AI Agent error:", error);
    res.status(500).json({ error: "Failed to generate CV content" });
  }
});

app.listen(PORT, () => {
  console.log(`AI Agent service running on port ${PORT}`);
});
