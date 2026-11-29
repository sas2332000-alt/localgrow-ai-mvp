# LocalGrow AI — MVP starter

A responsive Next.js prototype for an AI-powered local business marketing platform.

## Current status
- Responsive dashboard shell
- Business profile demo form
- AI Content Studio interface with clearly labelled sample preview
- Placeholder screens for poster studio, planner and insights
- Initial Supabase database schema with row-level security

**Important:** This first build is a frontend prototype. The content preview is sample/demo content, not a live AI response. Authentication, database persistence, real AI generation, image generation, payments and publishing integrations are not connected yet.

## Run locally
1. Install Node.js LTS (18.18+; Node 20+ recommended).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open http://localhost:3000

## Next development milestones
1. Connect Supabase Auth and save business profiles.
2. Add a server-side AI generation route. Keep `OPENAI_API_KEY` on the server only.
3. Save generated content in `content_generations`.
4. Add poster generation and secure image storage.
5. Add service enquiry workflow and admin panel.
6. Add Razorpay subscriptions only after validating demand.

## Environment variables
Copy `.env.example` to `.env.local` and fill values when integrations are added. Never expose service-role keys or AI API keys in browser code.
