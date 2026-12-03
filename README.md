# 🚀 CampusPilot AI

### Less admin. More ambition.

Your personal AI Chief of Staff for Student Life.

[🌐 Live Application](https://campuspilot-ai-pink.vercel.app/) | [💻 Source Code](https://github.com/sanjhverma/campuspilot-ai)

**Homingo Hack Days 2026**
- Track: Agents
- Problem Statement: A3 — A Personal Staff for Everyone
- Participation: Solo
- Version: 2.0

---

## 🎯 The Problem

Students receive important information through scattered emails,
college notices, internship announcements, scholarship updates,
and hackathon invitations.

Manually reading these messages, identifying deadlines, checking
eligibility, and organising tasks creates unnecessary administrative
work and increases the risk of missing opportunities.

Students deserve a personal assistant that helps them focus on
learning rather than managing information.

## 💡 Our Solution

CampusPilot AI transforms unstructured student notices into
personalised, evidence-backed action plans.

Instead of simply summarising information, CampusPilot identifies
what needs to be done, when it needs to be done, and what steps
the student should take next.

Students remain in control through a human approval workflow.

## ✨ Key Features

| Feature | Description |
|---|---|
| Smart Inbox | Analyse college notices and multiple opportunities |
| AI Action Centre | Generate structured, prioritised action plans |
| Eligibility Analysis | Assess opportunities against student profiles |
| Deadline Extraction | Identify important dates and submission deadlines |
| Source Evidence | Display exact supporting quotes from notices |
| Human Approval | Review actions before exporting reminders |
| Smart Timeline | Organise deadlines chronologically |
| Calendar Export | Download calendar reminders in ICS format |
| Local Memory | Optionally preserve tasks across browser refreshes |
| Daily Planner | Identify pending approved tasks |
| Progress Tracking | Track reviewed and completed actions |
| Deadline Proximity | Flag nearby deadlines for review |
| Draft Assistance | Generate optional communication drafts |

## ⚙️ How It Works

1. The student enters a profile and pastes a notice.
2. The backend sends the content to Google Gemini.
3. The AI identifies tasks, deadlines, eligibility and next steps.
4. Supporting source quotes are checked against the input.
5. Structured results appear in the Action Centre.
6. The student reviews and approves relevant actions.
7. Approved tasks appear in the planner.
8. Students can export reminders and track completion.

## 🏗️ System Architecture

```text
Student Input
     |
     v
CampusPilot Dashboard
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
     +-- Calendar Export
     +-- Daily Planner
     +-- Local Task Storage
     +-- Progress Tracking
