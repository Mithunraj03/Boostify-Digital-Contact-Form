# Boostify Digital — Landing Page

A clean, modern, and fully responsive landing page for **Boostify Digital**, a fictional digital marketing agency. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no dependencies, no build step.

---

## 📁 Project Structure

```
digital-marketing/
├── index.html    ← Main page (open in any browser)
├── style.css     ← All styles & responsive design
├── script.js     ← Smooth scroll, animations, form handling
└── README.md     ← You are here
```

## ✨ Features

| Feature | Description |
|---|---|
| **Responsive Design** | Fully optimized for mobile, tablet, and desktop |
| **Smooth Scrolling** | Navigation links glide to their target sections |
| **Fade-In Animations** | Sections animate into view on scroll (IntersectionObserver) |
| **Mobile Navigation** | Hamburger menu with slide-in panel and animated toggle |
| **Contact Form** | Client-side validation with inline error states and a success message |
| **SEO Ready** | Semantic HTML5, meta tags, proper heading hierarchy |
| **Zero Dependencies** | No npm, no frameworks — works offline by opening `index.html` |

---

## 🚀 Deploy to Vercel (Step-by-Step)

### Option A — Deploy via GitHub (Recommended)

1. **Push to GitHub**
   - Create a new repository on [github.com](https://github.com/new)
   - Push this project to the repo:
     ```bash
     git init
     git add .
     git commit -m "Initial commit — Boostify Digital landing page"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
     git push -u origin main
     ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in (or sign up — it's free)
   - Click **"Add New…" → "Project"**
   - Select **"Import Git Repository"** and choose the repo you just pushed
   - Vercel will auto-detect this as a static site — no build settings needed

3. **Deploy**
   - Click **"Deploy"**
   - Vercel will build and deploy your site in seconds
   - You'll receive a live URL like `https://your-project.vercel.app`

4. **Automatic Updates**
   - Every time you push to `main`, Vercel will automatically redeploy

### Option B — Deploy via Vercel CLI

1. **Install the Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Log in**
   ```bash
   vercel login
   ```

3. **Deploy from the project folder**
   ```bash
   cd path/to/digital-marketing
   vercel
   ```
   - When prompted, accept the defaults
   - Vercel will detect a static site and deploy it

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

---

## 🖥️ Local Development

No build step needed. Just open `index.html` in your browser:

- **Windows**: Double-click `index.html`, or run:
  ```
  start index.html
  ```
- **macOS**: Run `open index.html`
- **Linux**: Run `xdg-open index.html`

Or use VS Code's **Live Server** extension for auto-refresh during development.

---

## 📄 License

This project is provided as-is for educational and demonstration purposes. Feel free to modify and use it for your own projects.
