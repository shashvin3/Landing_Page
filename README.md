# React University Landing Pages (Assessment-ready)

Two responsive landing pages (Amity & Manipal) built with **React + Vite + Tailwind** and **Netlify Functions** for APIs.

## Features
- Two routes: `/amity` and `/manipal`
- CTA buttons and a **modal** that fetches **course-wise fees** from serverless API
- **Lead form** posts JSON to your **Pipedream** webhook
- Responsive, clean UI
- Ready for SSL hosting on **Netlify**

## Quick Start
```bash
# 1) Install deps
npm i

# 2) Run locally
npm run dev

# Functions locally (optional): requires Netlify CLI
# netlify dev

# 3) Set your Pipedream endpoint
# edit: src/api/config.js
export const PIPE_URL = "https://eoqp...m.pipedream.net"

# 4) Build
npm run build
```

## Deploy to Netlify
- Create a new site and connect this repo
- **Publish directory**: `dist`
- Functions directory is auto-detected: `netlify/functions`
- Test in production:
  - `/.netlify/functions/fees?university=amity`
  - `/.netlify/functions/courses?university=manipal`
  - open `/amity` and `/manipal`

## Structure
```
src/
  App.jsx
  main.jsx
  styles.css
  api/config.js
  pages/UniversityPage.jsx
  shared/FeesModal.jsx
  shared/CourseList.jsx
  shared/LeadForm.jsx

netlify/functions/
  fees.js
  courses.js
  universities.js
```