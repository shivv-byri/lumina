# 🌟 Lumina — Design Inspiration Platform (Websites designs)

Lumina is a modern web-based design inspiration platform built with **Next.js**, **Tailwind CSS**, and **shadcn/ui**.  
It showcases curated web designs, detailed case studies, advanced filtering, and smooth navigation for discovering high-quality digital experiences.

🔗 **Live Demo:**  
https://lumina-shivashankarbyri.vercel.app/

---  

## ✨ Features

- 🎨 Curated gallery of modern web designs
- 🔍 Search and filter by category, tags, rating, and year
- 📂 Dynamic slug pages for each design
- 🌙 Dark & Light theme support
- 📱 Fully responsive layout
- 🧭 Sticky navigation with dropdown & mobile menu
- 💳 Pricing plans (Free / Pro / Ultra)
- 🔐 Login & Signup pages (UI only)
- 🖼️ Image preview with lightbox zoom

---

## 🛠 Tech Stack

- **Framework:** Next.js (App Router) v16.1.6
- **Styling:** Tailwind CSS 4.1.18
- **UI Components:** shadcn/ui + Radix UI 1.4.3
- **Language:** TypeScript 5.9.3
- **Deployment:** Vercel

---
## 📊 Dataset Used

I collected approximately 20 website design samples across 5–6 different categories. These were gathered from design inspiration platforms such as Awwwards and Dribbble. The designs were saved as images, and relevant textual content was extracted for analysis.

This project was created strictly for educational and personal learning purposes and is not intended for any commercial use.

## 🛠 Data Collection Method

- Manually curated website designs from Awwwards and Dribbble  
- Captured screenshots and downloaded preview images  
- Extracted visible textual content manually  
- Organized metadata (title, category, year, tags, rating) into JSON files  
- No automated scraping was used

---
## 📁 Project Structure
├── app/
│ ├── page.tsx
│ ├── gallery/
│ ├── layout.tsx
│ └── globals.css
├── components/
│ ├── Navbar.tsx
│ ├── ClientNavbar.tsx
│ └── ui/
├── data/
│ ├── designs.json
│ └── testimonials.ts
├── lib/
│ └── utils.ts
├── public/
│ └── thumbnails/
└── components.json


---

## 🚀 Getting Started (Local Setup)

Clone the repository:


git clone https://github.com/your-username/lumina.git
cd lumina


## Install dependencies:

npm install


##Run development server:

npm run dev


Open in browser:

http://localhost:3000
