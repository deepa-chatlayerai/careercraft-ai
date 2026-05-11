import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

interface CVChunk {
  id: string;
  section: string;
  content: string;
  keywords: string[];
}

const cvChunks: CVChunk[] = [
  {
    id: '1',
    section: 'experience',
    content: 'Software Engineer at Sinch/Chatlayer.ai for 3+ years. Built conversational AI platform features end to end. Designed conversational insights pipeline capturing misunderstood user expressions and passing structured data to NLP/LLM team.',
    keywords: ['typescript', 'react', 'node', 'graphql', 'mongodb', 'kafka', 'temporal', 'ai', 'llm']
  },
  {
    id: '2',
    section: 'experience',
    content: 'Built and maintained customer support channel integrations using webhooks. Converted long running backend jobs into Temporal workflows. Used Datadog to monitor consumer lag.',
    keywords: ['webhooks', 'temporal', 'backend', 'microservices', 'api']
  },
  {
    id: '3',
    section: 'experience',
    content: 'Full Stack Developer at Lifepowr. Built real time energy monitoring dashboards owning React frontend and Node.js backend services.',
    keywords: ['react', 'node', 'javascript', 'api', 'rest']
  },
  {
    id: '4',
    section: 'skills',
    content: 'Technical skills: JavaScript, TypeScript, React, Node.js, Express, MongoDB, GraphQL, Docker, Kubernetes, AWS, Redis, Git, REST APIs, CI/CD',
    keywords: ['javascript', 'typescript', 'react', 'node', 'express', 'mongodb', 'graphql', 'docker', 'kubernetes', 'aws', 'redis', 'git', 'ci/cd']
  },
  {
    id: '5',
    section: 'education',
    content: 'Bachelor of Science in Computer Science from KLE Technological University, India.',
    keywords: ['computer science', 'engineering']
  }
];

app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'cv-store',
        timeStamp: new Date().toISOString()
    });
});

app.post('/match', (req, res) => {
    const {keywords} = req.body;
    
    if(!keywords || !Array.isArray(keywords)) {
        return res.status(400).json({error: 'keywords array is required'});
    };

    const matched = cvChunks
    .map(chunk => {
      const matchCount = keywords.filter((kw: string) =>
        chunk.keywords.includes(kw.toLowerCase())
      ).length;
      return { ...chunk, matchCount };
    })
    .filter(chunk => chunk.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount);

    res.json({
    success: true,
    totalChunks: matched.length,
    relevantCV: matched
  });

});

app.listen(PORT, () => {
    console.log('CV Store service is running on port ' + PORT);
});
