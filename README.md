# 🚀 Accredian Enterprise Page Clone

## 👋 About This Project

This project is part of an internship assignment where I had to recreate parts of the Accredian Enterprise landing page using Next.js.

Instead of just copying the UI, I focused on building something that actually **behaves like a real product** — with working buttons, a lead capture flow, and clean component structure.

---

## 🧠 My Approach

I broke the page into small reusable sections like Hero, Features, FAQ, etc., and built everything using functional components.

Rather than going for pixel-perfect design, I focused on:

* clean layout
* responsiveness
* proper structure
* real interaction (not just static UI)

---

## 🔘 The Most Important Part (CTA + Lead Flow)

One thing I made sure to implement properly:

👉 When a user clicks **“Enquire Now” or “Contact Us”**, something should actually happen.

So I built a simple flow:

* All CTA buttons scroll to a **lead form section**
* The form collects user details (name + email)
* Data is sent to an API route (`/api/lead`)
* (Optional) Can be stored in MongoDB

This was the part where I spent most time debugging and refining.

---

## ⚙️ Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Next.js API Routes
* MongoDB (optional integration)
* Deployed on Vercel

---

## 😅 Challenges I Faced

This project wasn’t just “build and done” — I ran into a few real issues:

* Buttons were not working at all
  → Learned about **Server vs Client Components**

* `onClick` not firing
  → Fixed using `"use client"`

* Scroll wasn’t working
  → Realized I didn’t even have a target section 😄

* Hydration errors
  → Turned out to be browser extensions (not my code)

Honestly, debugging these taught me more than the UI part.

---

## 🤖 Where I Used AI (and where I didn’t)

I did use tools like ChatGPT, v0 by Versel, and Copilot for:

* structuring components
* debugging errors
* understanding Next.js behavior

But I didn’t just copy-paste.

I had to:

* fix issues manually
* restructure components
* connect everything properly

---

## ✅ What Works Now

* Fully responsive landing page
* All CTA buttons working
* Smooth scroll to form
* Lead capture form connected to API
* Clean and modular code

---

## 🚀 Running the Project

```bash
npm install
npm run dev
```

---

## 🌐 Deployment

The project is deployed on Vercel.

Every push to GitHub automatically redeploys the app.

---

## 🔮 If I Had More Time

I’d definitely:

* add proper form validation
* store leads in database properly
* add animations (Framer Motion)
* improve UI polish
* maybe add analytics

---

## 👤 About Me

I’m currently preparing for placements and building projects like this to improve my frontend and full-stack skills.

This assignment helped me understand how real applications are structured — not just how they look.

---

## 🙌 Thanks for Reviewing

If you made it this far, I appreciate it!

---
