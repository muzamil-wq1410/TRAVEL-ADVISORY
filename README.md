# Sentinel Travel Advisory

An AI-powered professional travel risk analyst app.

## Setup Instructions

1.  **Get a Free API Key**:
    *   Go to [Google AI Studio](https://aistudio.google.com/).
    *   Create a new API key.

2.  **Running Locally**:
    *   Create a file named `.env` in the root of this project.
    *   Add the following line to the file:
        ```env
        API_KEY=your_api_key_here
        ```
    *   Run your development server (e.g., `npm run dev` if using Vite).

3.  **Deployment (e.g., GitHub Pages, Vercel, Netlify)**:
    *   Go to your project settings in your hosting provider dashboard.
    *   Find the "Environment Variables" section.
    *   Add a new variable named `API_KEY` with your Google Gemini API key as the value.

**Note**: The application strictly requires `process.env.API_KEY` to function. Ensure this is exposed to the client-side code during the build process if you are using a bundler like Vite or Webpack. For Vite, you might need to prefix it as `VITE_API_KEY` and update `geminiService.ts` to use `import.meta.env.VITE_API_KEY` depending on your build setup, but standard Node-based environments use `process.env.API_KEY`.
