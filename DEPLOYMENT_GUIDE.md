# Deployment Guide for Disciplinary AI Literacy MVP

This is a **Static React Application**. It uses a simulated AI backend for the prototype, making it extremely easy to deploy for free.

## Option 1: Vercel (Recommended)

1.  **Push to GitHub**:
    ```bash
    git init
    git add .
    git commit -m "Ready for deploy"
    # ... follow GitHub instructions to push ...
    ```
2.  **Deploy**:
    - Go to [vercel.com](https://vercel.com).
    - Import your repo.
    - Click **Deploy**.
    - _No environment variables or API keys needed._

## Option 2: Netlify (Drag & Drop)

1.  **Build**:
    ```bash
    npm run build
    ```
2.  **Deploy**:
    - Drag the `dist` folder to [netlify.com](https://netlify.com) "Drop" zone.

## Note

This version uses a **simulation** for the AI responses. It does not require a Google Gemini API key.
