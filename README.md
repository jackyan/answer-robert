# Smart Q&A Customer Screening System (Demo)

This is a **Next.js 14+ (App Router)** prototype for an intelligent customer screening system. It simulates a token-based entry, conversational qualifications (preset + free text), and data collection.

## 🚀 Quick Start

### 1. Installation
```bash
npm install
npm run dev
# App will run on http://localhost:3000 (or 3001 if busy)
```

### 2. Live Demo Links (Local)
- **VIP Flow**: [http://localhost:3001/s/vip-token-123](http://localhost:3001/s/vip-token-123)
- **Standard Flow**: [http://localhost:3001/s/std-token-456](http://localhost:3001/s/std-token-456)
- **Error Mock**: [http://localhost:3001/s/expired-token](http://localhost:3001/s/expired-token)

*(Note: If port 3000 is free, use 3000. Check console output.)*

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Ant Design
- **State**: Zustand (Client Session/Chat Store)
- **Mock Data**: `src/services/mock-data.ts`

## 📋 Assumptions
1.  **Backend**: We assume a BFF (Backend-for-Frontend) exists to validate tokens. This is mocked in `MockApi`.
2.  **LLM Integration**: The "Search Fallback" and "KB Hit" are simulated with simple keyword matching loops. Real implementation would call OpenAI/Vector DB.
3.  **Authentication**: The `token` URL param acts as a 1-time magic link. No separate login required.
4.  **I18n**: The codebase is English-first but structured to allow `next-intl` integration easily.

## 📁 Project Structure
```
src/
├── app/s/[token]/      # Dynamic Token Routes
│   ├── chat/           # Chat Interface
│   ├── form/           # Data Collection
│   └── done/           # Completion
├── components/
│   ├── business/       # Domain components (QuestionCard)
│   └── ui/             # Atomic UI
├── services/           # Mock API & Types
└── store/              # Zustand Store
```

## 🚢 Deployment
- **Vercel**: Simply push to GitHub and import to Vercel. Zero config required.
- **Docker**:
  ```dockerfile
  FROM node:18-alpine
  WORKDIR /app
  COPY . .
  RUN npm install && npm run build
  CMD ["npm", "start"]
  ```
