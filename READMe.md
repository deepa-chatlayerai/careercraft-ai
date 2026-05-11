# CareerCraft AI 🚀

An AI-powered job application assistant that analyses job descriptions 
and tailors your CV automatically using RAG and agentic AI.

## Tech Stack
- TypeScript · Node.js · Express
- Microservices architecture
- Docker · Kubernetes
- Claude AI API (Anthropic)
- GitHub Actions CI/CD
- AWS deployment

## Architecture
- **Gateway service** — API gateway, routes traffic to microservices
- **JD Parser service** — extracts skills and keywords from job descriptions
- **CV Store service** — stores and embeds your CV for RAG
- **AI Agent service** — calls Claude API to generate tailored output

## Services
| Service | Port | Status |
|---------|------|--------|
| Gateway | 3000 | ✅ Live |
| JD Parser | 3001 | 🚧 Building |
| CV Store | 3002 | 🚧 Building |
| AI Agent | 3003 | 🚧 Building |

## Getting Started
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/careercraft-ai.git

# Install dependencies
cd careercraft-ai
npm install

# Start gateway service
cd services/gateway
npm run dev
```

## Author
Deepa Kulkarni — Software Engineer
[LinkedIn](https://www.linkedin.com/in/deepa-kulkarni-25567467)