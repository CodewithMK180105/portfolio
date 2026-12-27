# Manishkumar Gupta · Software Engineering Portfolio

[GitHub](https://github.com/CodewithMK180105) · [LinkedIn](https://www.linkedin.com/in/manishk-gupta/) · [Email](mailto:manishkumar180105@gmail.com)

I build backend systems, full-stack applications, and AI-powered tools. This repository contains my personal portfolio, a single-page site where I share my projects, work experience, cloud certifications, and hackathon results.

## Selected projects

Each project has its own repository. The portfolio brings together screenshots, technical details, and demos so you can explore the work without running each application locally.

| Project | What it does | Demo |
| --- | --- | --- |
| [Seekr](https://github.com/CodewithMK180105/seekr) | Combines keyword and semantic search to answer research questions with citations. | [Try Seekr](https://seekr.mkgupta.in/) |
| [MailPilot](https://github.com/CodewithMK180105/mailpilot) | Imports recipient lists, schedules personalized email campaigns, and tracks delivery. | [Try MailPilot](https://mailpilot.mkgupta.in/) |
| [KeepMyNotes](https://github.com/CodewithMK180105/keepmynotes) | Lets teams sketch, write Markdown, and edit diagrams together on a shared whiteboard. | [Try KeepMyNotes](https://keepmynotes.mkgupta.in/) |
| [EduTrace AI](https://github.com/CodewithMK180105/EduTrace-Ai) | Turns YouTube lectures into transcripts, summaries, and quizzes. | [Watch the walkthrough](https://youtu.be/W2O-F-VXsIA?si=UsG8lUt15M3vpcGH) |

## How the site works

The portfolio uses **Next.js 16** with the App Router, **React 19**, and **TypeScript**. Tailwind CSS and custom styles give each section a distinct format, from a handwritten notebook page for the introduction to ticket-style credentials linked to Credly.

- **Themes** — `next-themes` follows the system preference until you choose light or dark mode.
- **Motion** — Framer Motion and CSS scroll animations reveal sections, move the background contours, and show reading progress. The site respects reduced-motion preferences.
- **Galleries** — Embla Carousel powers project screenshots and hackathon photos.
- **Contact** — The form sends messages directly to Web3Forms. The portfolio requires no local database.

## Run locally

Use Node.js 20.9 or newer and npm. The first build needs internet access to fetch Geist, Geist Mono, and Kalam through `next/font`.

```sh
git clone https://github.com/CodewithMK180105/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment file is required to preview the site.

> **Before testing the contact form in a fork**, replace the Web3Forms `access_key` in [Contact.tsx](src/components/Contact.tsx) with your own. The existing form sends real messages to the configured recipient.

## Update the portfolio

Content lives alongside the components that render it. Start with [page.tsx](src/app/page.tsx) to change the section order.

| To update | Edit |
| --- | --- |
| Introduction, portrait, and About page | [Hero.tsx](src/components/Hero.tsx) |
| Roles and responsibilities | [Experience.tsx](src/components/Experience.tsx) |
| Project descriptions, technology lists, and demos | [Projects.tsx](src/components/Projects.tsx) |
| Credentials and verification links | [Certifications.tsx](src/components/Certifications.tsx) |
| Technical skills and hackathon results | [Skills.tsx](src/components/Skills.tsx) and [Hackathons.tsx](src/components/Hackathons.tsx) |
| Navigation, social links, and contact details | [navbar.tsx](src/components/navbar.tsx) and [Contact.tsx](src/components/Contact.tsx) |
| Theme colors, layouts, and animation | [portfolio.css](src/app/portfolio.css) and [globals.css](src/app/globals.css) |

Store screenshots and photos in [public/images](public/images). Reference them from the site root, for example `/images/seekr-1.png`. The order of paths in a project's image array determines the slide order.

## Check a production build

```sh
npm run lint
npm run build
npm start
```

Stop the development server first if it is using port 3000. After starting the production server, check the mobile menu, theme switch, project galleries, and credential links.
