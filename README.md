# 🚀 Vasanthakumar R - Personal Portfolio Website

An ultra-modern, colorful, high-performance portfolio website built for **Vasanthakumar R** (Aspiring AI/ML Engineer & Full-Stack Developer).

![Profile](assets/profile.jpg)

---

## ✨ Features & Visual Highlights

- **Vibrant & Colorful Cyber Aesthetic**:
  - 4 Dynamic Color Themes switchable on the fly:
    - ⚡ **Cyber Neon** (Electric Cyan, Hyper Magenta & Violet)
    - 🌲 **Aurora Borealis** (Emerald, Cyan & Violet)
    - 🌅 **Electric Sunset** (Vibrant Orange, Rose & Purple)
    - 🌌 **Cosmic Blue** (Sapphire, Azure & Indigo)
  - Interactive constellation particle canvas that reacts to mouse movement.
  - Floating badges with orbiting micro-animations around your profile photo.
  - Glassmorphism frosted-glass cards with subtle glowing borders.
- **Dynamic Content & Sections**:
  - **Hero Section**: Dynamic typewriter role switcher, quick contact pills, and live availability badge.
  - **Metrics Bar**: Animated counter statistics (8.20 CGPA, 500+ datasets, 35% efficiency boost).
  - **About Me**: Narrative overview, college details (Sri Sairam Engineering College), and domain pillars.
  - **Interactive Skill Matrix**: Filterable categories (AI/ML, Generative AI, Full-Stack, Data Tools) with trending badges.
  - **Industry Experience Timeline**: 1M1B Green Skills Academy & 8Queens Software Technologies with impact tags.
  - **Featured Projects**: AI-Powered Document Assistant Using RAG & LiveFleets IoT Fleet Management System with deep-dive architectural modals.
  - **Honors & Certifications**: 2nd Prize awards at Sathyabama University and Dhanalakshmi Srinivasan College, plus Oracle Academy AI Certification.
  - **Contact Section**: One-click copy for email (`rajav6082@gmail.com`) and phone (`+91 9342852008`), direct social links (LinkedIn, GitHub), and an email dispatch form.
  - **Quick Resume Modal**: Built-in resume viewer with print-to-PDF support.

---

## 📂 Project Structure

```
vasanth-portfolio/
│
├── index.html        # Main semantic HTML5 markup with accessible tags & meta info
├── style.css         # Modern styling, theme variables, glassmorphism, responsive queries
├── script.js         # Interactive particles, theme switcher, typewriter, filters, modals
├── README.md         # Documentation & deployment guide
└── assets/
    └── profile.jpg   # Profile photograph
```

---

## 💻 How to Run Locally

### Option 1: Direct File Launch
Simply double-click `index.html` or right-click and choose **Open with > Chrome / Edge / Firefox**.

### Option 2: Local Web Server
You can launch a lightweight local server using either Python or Node.js:

```powershell
# Using Python
python -m http.server 8000

# Or using Node.js / npx
npx serve .
```
Then navigate to `http://localhost:8000` in your browser.

---

## 🌐 Free 1-Click Deployment

### 1. GitHub Pages (Recommended)
1. Create a repository on GitHub named `portfolio` or `Vasanth137443.github.io`.
2. Push this folder's contents to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/Vasanth137443/<your-repo>.git
   git push -u origin main
   ```
3. In GitHub Settings > Pages, select `Branch: main`, `Folder: / (root)`, and click **Save**. Your site is now live at `https://Vasanth137443.github.io`!

### 2. Netlify Drop
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `vasanth-portfolio` folder directly into your browser.
3. Your site goes live instantly with an HTTPS URL.

### 3. Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside the `vasanth-portfolio` directory and follow the prompts.

---

## 🛠️ Personalization & Updates
- To update your phone or email, edit the respective fields in `index.html`.
- To change or add more projects, update the cards in `index.html` and the `projectDetails` object in `script.js`.
