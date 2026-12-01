# CampusPilot AI
A premium student-first AI agent prototype for **Homingo Hack Days 2026** under **A3: A personal staff for everyone**.

## What it does
CampusPilot turns scattered notices, emails and opportunity posts into a stylish, evidence-backed action centre for students.

### Core features
- Paste a notice, hackathon email, internship post or scholarship announcement.
- Extract actionable tasks with deadlines, eligibility notes, and exact supporting quotes.
- Review steps in a polished dashboard UI.
- Human approval workflow before action.
- Download calendar reminders (.ics).
- Copy draft communication for the student.
- Offline preview mode with built-in samples.
- Live AI mode through a server-side Gemini endpoint.

## Project structure
- `index.html` — main app markup
- `style.css` — premium responsive UI
- `script.js` — client-side app logic
- `api/agent.js` — Vercel serverless function for Gemini

## Deploy on Vercel
1. Import the repository into Vercel.
2. Keep root directory as `./` and preset as `Other`.
3. Add the environment variable:
   - `GEMINI_API_KEY` = your Google AI Studio API key
4. Optional: `GEMINI_MODEL` if you want to override the default model.
5. Deploy.

## Important security note
If an API key was ever shown in screenshots or chat, **rotate it before public submission**.

## Demo / judging notes
- UI is intentionally polished and student-friendly to strengthen the demo impression.
- Offline mode only supports bundled samples.
- Measured evaluation results are **not included yet** and should be added before final submission.
- The public API has no authentication or durable rate-limiting yet.

## v2
Sequential notice ingestion accumulates tasks in one workspace. Optional browser-local saving, completion tracking, deadline proximity warnings, and a sorted approved-task planner. Latest response time and progress are actual UI state, not evaluation claims. No background monitoring or cloud sync. Public API protection and benchmark evaluation remain outstanding.
