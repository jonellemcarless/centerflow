# CenterFlow

An education-center management web app: students, instructors, and
sessions, built by someone who actually manages an education center.

## Why I'm building this

I manage an education center. The core system handles students and
sessions fine, but a huge part of running the center lives outside
it: daily opening and closing checklists, attendance tracking,
birthday cards, center chores, and the follow-up work that keeps
families enrolled, from checking in with new leads after a trial to
keeping parents informed about their child's progress. Right now
those live on paper clipboards and in separate spreadsheets, which
makes it hard to see what is done, what is slipping, and which
families need attention before they quietly drift away.

CenterFlow is my attempt to bring that operational layer into one
place: students, instructors, and sessions, plus the everyday tasks
and family follow-ups around them. It is also my flagship project
as I move into software development, built from problems I deal
with at work every day.

## MVP

- Students: create, edit, archive, search
- Instructors: records assignable to sessions
- Sessions: one student + one instructor + time + status
- Dashboard: today's sessions and simple counts

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express (REST API)
- Database: SQLite (moving to Postgres when multi-user/hosting demands it)
- Deployment: Vercel + Render

## Run it locally

Client: `cd client && npm install && npm run dev`
Server: `cd server && npm install && npm run dev`
Health check: http://localhost:4000/api/health

## Roadmap

- [x] Repo + running skeleton + health route
- [ ] Database schema + seed data
- [ ] Students API + UI
- [ ] Instructors + sessions, double-booking rule
- [ ] Dashboard, tests, public deployment