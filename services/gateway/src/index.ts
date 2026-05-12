import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const JD_PARSER_URL = process.env.JD_PARSER_URL || 'http://localhost:3001';
const CV_STORE_URL = process.env.CV_STORE_URL || 'http://localhost:3002';
const AI_AGENT_URL = process.env.AI_AGENT_URL || 'http://localhost:3003';

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'gateway',
    timestamp: new Date().toISOString()
  });
});

app.post('/analyse', async (req, res) => {
  const { jobDescription } = req.body;

  if (!jobDescription) {
    res.status(400).json({ error: 'jobDescription is required' });
    return;
  }

  try {
    // Step 1 — call jd-parser
    console.log('Step 1: Calling jd-parser...');
    const parserResponse = await fetch(`${JD_PARSER_URL}/parse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription })
    });
    const parserData = await parserResponse.json() as { keywords: string[] };
    console.log('Keywords extracted:', parserData.keywords);

    // Step 2 — call cv-store
    console.log('Step 2: Calling cv-store...');
    const cvResponse = await fetch(`${CV_STORE_URL}/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keywords: parserData.keywords })
    });
    const cvData = await cvResponse.json() as { relevantCV: object[] };
    console.log('Relevant CV chunks:', cvData.relevantCV.length);

    // Step 3 — call ai-agent
    console.log('Step 3: Calling ai-agent...');
    const aiResponse = await fetch(`${AI_AGENT_URL}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobDescription,
        keywords: parserData.keywords,
        relevantCV: cvData.relevantCV
      })
    });
    const aiData = await aiResponse.json();

    // Step 4 — return everything
    res.json({
      success: true,
      keywords: parserData.keywords,
      matchedChunks: cvData.relevantCV.length,
      result: aiData
    });

  } catch (error) {
    console.error('Gateway error:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(PORT, () => {
  console.log(`Gateway service running on port ${PORT}`);
});