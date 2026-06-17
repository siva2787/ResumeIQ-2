# ResumeIQ — Production-Grade AI Resume Analyser

ResumeIQ is a modern, high-performance resume analysis platform designed for students and job seekers. It transforms a standard resume into an actionable career roadmap using AI-powered insights, ATS scoring, and mock interview preparation.

## 🚀 Key Features

-   **ATS Scoring**: Deep analysis of how well your resume matches automated screening systems.
-   **Skill Gap Analysis**: Identification of missing keywords and technical skills for your target role.
-   **AI Rewrites**: Intelligent transformation of weak bullet points into impactful, achievement-oriented lines.
-   **Interview Prep**: Generation of tailored Technical, HR, and Project-based questions.
-   **Roast Mode**: Brutal but honest feedback to help you see your resume through a recruiter's eyes.
-   **Unlimited & Free**: Powered by **Claude 3.7 Sonnet** via **Puter.js**, providing unlimited scans without an API key.

## 🛠️ Technology Stack

-   **Frontend**: React 19 + Vite
-   **Language**: TypeScript (Strict Mode)
-   **Styling**: Tailwind CSS 4 + CSS Variables
-   **Animations**: Framer Motion
-   **State**: Zustand
-   **Backend/AI**: Puter.js (Cloud Auth, FS, and AI Chat)
-   **Icons**: Lucide React
-   **Components**: Custom design system inspired by shadcn/ui

## 🏗️ Architecture

The project follows a **Modular Clean Architecture**:

-   **`/src/components`**: Atomic and composite UI elements. Atomic elements (Buttons, Badges) are decoupled from business logic.
-   **`/src/services`**: The single source of truth for external API interactions (Puter.js).
-   **`/src/hooks`**: Encapsulates complex business logic (e.g., the `useAnalysis` pipeline).
-   **`/src/store`**: Centralized application state using Zustand for predictable data flow.
-   **`/src/utils`**: Pure helper functions, including the `promptBuilder` for AI orchestration.

## 📦 Getting Started

### Prerequisites

-   Node.js (v18+)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <your-repo-url>
    cd resume-iq
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

## 🚀 Deployment

The app is built to be serverless and can be deployed easily to any static hosting provider.

### Vercel / Netlify / GitHub Pages

1.  Build the project:
    ```bash
    npm run build
    ```
2.  Deploy the `dist` folder.
3.  Ensure your deployment URL is authorized in your **Puter.js** dashboard if you are using a custom Puter app ID.

## 📄 License

MIT © ResumeIQ Team
