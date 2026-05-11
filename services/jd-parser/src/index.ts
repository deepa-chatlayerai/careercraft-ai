import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'jd-parser',
        timeStamp: new Date().toISOString()
    });
});

app.post('/parse',(req, res) => {
    const {jobDescription} = req.body;

    if(!jobDescription) {
        return res.status(400).json({error: 'jobDescription is required'});
    }

    const keywords = extractKeywords(jobDescription);

    res.json({
        success: true,
        keywords
    });
});

function extractKeywords(text: string): string[] {
    const techKeywords = [ 'typescript', 'javascript', 'react', 'node', 'express',
    'mongodb', 'graphql', 'docker', 'kubernetes', 'aws',
    'redis', 'kafka', 'postgresql', 'rest', 'api',
    'microservices', 'ci/cd', 'git', 'agile', 'scrum',
    'temporal', 'argocd', 'ray', 'llm', 'ai', 'rag'];

    return techKeywords.filter(keyword => text.toLocaleLowerCase().includes(keyword));
}

app.listen(PORT, () => {
    console.log('JD parser service is running on port ' + PORT);
});