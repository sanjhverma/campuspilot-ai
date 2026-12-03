# 🚀 CampusPilot AI

### Less admin. More ambition.

Your Personal AI Chief of Staff for Student Life.

![Version](https://img.shields.io/badge/Version-2.0-blue)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-purple)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌐 Live Application

**[Launch CampusPilot AI](https://campuspilot-ai-pink.vercel.app/)**

## 🏆 Hackathon Details

| Parameter | Details |
|---|---|
| Event | Homingo Hack Days 2026 |
| Track | AI Agents |
| Problem Statement | A3 - A Personal Staff for Everyone |
| Participation | Solo |
| Version | 2.0 |

---

## 🎯 The Problem

Students constantly receive academic notices, internship
announcements, scholarship opportunities and hackathon
invitations across different communication channels.

Managing deadlines, checking eligibility, preparing
documents and organising tasks manually can become
overwhelming.

Important opportunities are often missed because students
lack a centralised system to manage administrative work.

CampusPilot AI addresses this problem by bringing
student opportunities and action planning into one workspace.

## 💡 The Solution

CampusPilot AI is a student-focused personal AI assistant
that transforms unstructured notices into personalised,
prioritised and evidence-backed action plans.

Unlike a conventional chatbot that only answers questions,
CampusPilot connects AI reasoning with structured task
management, human approval, calendar exports, local memory
and progress tracking.

The objective is simple: help students spend less time
managing opportunities and more time pursuing them.

## ✨ Core Features

| Feature | Functionality |
|---|---|
| Smart Inbox | Analyse pasted notices and opportunities |
| AI Action Centre | Generate structured action plans |
| Eligibility Analysis | Assess student profile compatibility |
| Deadline Extraction | Identify submission deadlines |
| Source Evidence | Display exact supporting source quotes |
| Smart Timeline | Organise upcoming deadlines |
| Human Approval | Review and approve suggested actions |
| Calendar Export | Generate downloadable ICS reminders |
| Local Memory | Preserve tasks across browser refreshes |
| Daily Planner | Organise pending approved actions |
| Progress Tracking | Monitor task completion |
| Deadline Proximity | Flag closely spaced pending deadlines |
| Draft Assistance | Generate optional communication drafts |
| Responsive UI | Student-friendly dashboard experience |

## 🧠 Agent Workflow

1. The student enters an optional academic profile.
2. The student pastes one or more opportunity notices.
3. Google Gemini analyses the unstructured information.
4. The agent extracts deadlines, eligibility and requirements.
5. Supporting source quotes are validated against the input.
6. Structured actions appear in the AI Action Centre.
7. The student reviews and approves relevant actions.
8. Approved actions appear in the daily planner.
9. Students can export calendar reminders.
10. Completed actions update the progress dashboard.

## 🏗️ System Architecture

    Student Profile + Notices
                |
                v
    CampusPilot AI Dashboard
                |
                v
    Vercel Serverless API
                |
                v
    Google Gemini AI
                |
                v
    Structured Action Extraction
                |
                v
    Source Evidence Validation
                |
                v
    Human Review and Approval
                |
                v
    Approved Action Queue
                |
                +-- Smart Timeline
                +-- Daily Planner
                +-- Calendar Export
                +-- Local Memory
                +-- Progress Tracking

The application combines AI-powered language understanding
with deterministic JavaScript logic for task organisation,
storage, calendar generation and progress management.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive dashboard design |
| JavaScript | Application logic |
| Google Gemini API | AI reasoning and extraction |
| Vercel Functions | Server-side API |
| Browser Local Storage | Optional task persistence |
| iCalendar | Calendar reminder generation |
| GitHub | Source code management |
| Vercel | Production deployment |

## 📊 Preliminary Performance Evaluation

The application was manually tested on its live deployment
between 1 and 3 December 2026.

| Test Case | Version | Response Time | Correct Deadlines |
|---|---|---:|---:|
| Homingo Hackathon Notice | v1 | 2.38s | 1/1 |
| Simulated Internship Notice | v2 | 1.66s | 1/1 |
| Multiple Simulated Notices | v2 | 1.26s | 2/2 |

### Observed Results

- Average observed response time: 1.77 seconds.
- Correct deadlines across these tests: 4 out of 4.
- Source-backed actions in multi-notice test: 2 out of 2.
- Approved actions in multi-notice test: 2 out of 2.
- Task completion tracking: Verified.
- Browser-local persistence: Verified.
- Daily planner: Verified.
- Calendar reminder download: Successfully tested.

These are preliminary manual observations from three
analysis runs, not a comprehensive accuracy benchmark.

No general accuracy or time-saving guarantee is claimed.

## 🧪 Reproduce the Multi-Notice Test

Student profile:

Second-year undergraduate student in India.

Sample notice:

> Data Science Internship: Second-year undergraduate
> students in India are eligible. Submit your resume
> and statement of purpose by 10 December 2026
> at 5 PM IST.
>
> AI Innovation Challenge: Open to undergraduate
> students in India. Submit your GitHub repository
> and demo video by 10 December 2026 at 6 PM IST.

Expected results:

- Two distinct actionable opportunities.
- Correct extraction of both deadlines.
- Relevant supporting source quotes.
- Personalised eligibility assessment.
- Independent approval and completion tracking.

These notices are simulated examples for testing.

## 🔐 Privacy and Responsible AI

CampusPilot is designed around human oversight.

- API credentials are configured server-side.
- Students review AI-generated recommendations.
- Source quotes allow users to inspect supporting evidence.
- Missing information can be marked as uncertain.
- Browser-local task saving is optional.
- No applications or emails are submitted automatically.

Live analysis sends submitted notices and profile information
to Google Gemini. Users should avoid confidential information.

Source evidence does not guarantee that every AI-generated
conclusion is correct.

## 📂 Project Structure

    campuspilot-ai/
    |
    +-- api/
    |   +-- agent.js
    |
    +-- index.html
    +-- style.css
    +-- script.js
    +-- README.md
    +-- .gitignore
    +-- LICENSE

## 🚀 Installation and Deployment

1. Clone or fork this repository.
2. Import the repository into Vercel.
3. Select the Other application preset.
4. Set the root directory to the repository root.
5. Configure the required environment variables.
6. Deploy the application.
7. Open the generated production URL.

### Environment Variables

| Variable | Description |
|---|---|
| GEMINI_API_KEY | Google Gemini API credential |
| GEMINI_MODEL | Supported Gemini model identifier |

Never commit API credentials to GitHub.

The local HTML preview supports bundled sample data.
Live custom notice analysis requires the server-side API.

## 🌍 Real-World Impact

CampusPilot aims to help students:

- Reduce repetitive administrative work.
- Organise academic and career opportunities.
- Identify relevant deadlines.
- Understand eligibility requirements.
- Prepare application documents.
- Track progress in a centralised workspace.
- Make informed decisions using source evidence.

## 💼 Business Potential

### Target Users

- University students
- College students
- Career development centres
- Student communities
- Educational institutions
- Training and placement departments

### Potential Business Model

- Free student productivity plan.
- Premium personal planning features.
- Institutional subscriptions.
- University career centre partnerships.

These represent potential commercial opportunities,
not validated revenue or existing partnerships.

## 🚧 Current Limitations

- Notices must currently be pasted manually.
- Local memory is browser-specific.
- Calendar reminders require manual import.
- AI-generated recommendations require verification.
- Deadline proximity warnings need further testing.
- Public API authentication and durable rate limiting
  require further implementation.
- Comprehensive performance evaluation remains future work.
- No background monitoring or cloud synchronisation.

## 🗺️ Future Roadmap

- Gmail integration
- Google Calendar integration
- Secure cloud-based memory
- Proactive deadline notifications
- Multilingual student assistance
- Personalised opportunity recommendations
- Mobile application
- Institutional analytics dashboard
- API authentication and rate limiting

## 🤖 AI-Assisted Development

CampusPilot AI was developed using AI-assisted coding
and design workflows, with manual deployment and
functional testing by the participant.

Google Gemini powers live notice analysis and
structured action generation.

## 👩‍💻 Developer

**Sanjh Verma**

BS in Data Science, IIT Madras

Solo Participant - Homingo Hack Days 2026

## 📜 License

This project is released under the MIT License.

---

### CampusPilot AI

**Empowering students to spend less time managing
opportunities and more time pursuing them.**
