<div align="center">
  <h1>Veritas - AI Fact Checker</h1>
  <p>An AI-powered application to detect fake news, fact-check claims, and analyze political statements using NVIDIA NIM and Meta Llama 3.3 70B.</p>
</div>

## Features

- **High-Accuracy Fact-Checking**: Powered by the advanced reasoning capabilities of `meta/llama-3.3-70b-instruct`.
- **Verdict System**: Classifies claims as `TRUE`, `FALSE`, `MISLEADING`, `UNVERIFIED`, or `MIXED`.
- **Executive Summaries**: Gives you a quick breakdown of complex political or news claims.
- **Detailed Analysis**: Provides a step-by-step logical breakdown of the claim's authenticity.
- **Privacy-First Proxy**: Built-in Vite proxy seamlessly handles API requests, keeping your API keys hidden from the browser.

## Run Locally

**Prerequisites:** Node.js

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your API Key:**
   Get an API key from [NVIDIA NIM](https://build.nvidia.com/) and add it to a `.env.local` file in the root directory:
   ```env
   NVIDIA_API_KEY=your_nvidia_api_key_here
   ```

3. **Run the app:**
   ```bash
   npm run dev
   ```
   *Your app will be available at `http://localhost:3000`.*

## Tech Stack
- React
- Vite
- TypeScript
- OpenAI Node SDK (configured for NVIDIA NIM integration)
