# 🚀 Abubeker Mohammed - Personal Portfolio Website

Personal portfolio website of **Abubeker Mohammed** — 3rd Year Information Systems Student, Web Developer, UI/UX Designer, Camera Operator, and Video Editor.

Built with clean semantic HTML5, modern responsive CSS3 (with CSS variables and dark/light theming), and vanilla JavaScript. Zero build tools or npm dependencies required!

---

## ✨ Highlights

- **🎓 Academic & Multidisciplinary Identity**: Custom tailored for a 3rd-year Information Systems student who blends technical development with creative video production.
- **🔗 Prominent LinkedIn Integration**: Direct link in the navigation header, hero action buttons, and contact panel (`https://www.linkedin.com/in/abubeker-mohammed`).
- **🌓 Dynamic Dark & Light Mode**: Smooth theme toggling that remembers the user's preference in `localStorage`.
- **⌨️ Animated Typewriter Headline**: Highlights Abubeker's core strengths:
  - *Responsive websites & web apps*
  - *Clean UI/UX prototypes in Figma*
  - *Cinematic videos & dynamic edits*
  - *Practical information systems*
- **🎯 3-Discipline Project Showcase & Modals**:
  - **Web Development**: *CampusHub - Student Portal & Resource Directory*
  - **UI/UX Design**: *FinFlow - Mobile Financial Wallet & Budgeting UI*
  - **Video & Cinematography**: *Urban Pulse - Cinematic Video & Event Highlight Reel*
- **🛠️ Filterable Skills Matrix**: Categorized across Web Development, UI/UX Design, Video & Camera, and Information Systems.
- **✉️ Working Contact Form**: Live client-side validation with instant feedback toasts.

---

## 📂 Project Structure

```text
personal-portfolio/
├── index.html       # Semantic HTML markup tailored for Abubeker Mohammed
├── style.css        # Responsive CSS, design tokens, light/dark themes, LinkedIn styles
├── script.js        # Typewriter, theme toggling, project filters, modal dialogs
└── README.md        # Documentation and deployment guide
```

---

## 🚀 How to Run & Preview

### Option 1: Direct File Open
Double-click [`index.html`](index.html) or right-click and choose **Open with > Chrome / Edge / Firefox**.

### Option 2: Local Server
```bash
# Using Python
python -m http.server 3000

# Or using Node npx serve
npx serve .
```
Visit `http://localhost:3000` in your browser.

---

## 🎨 How to Customize

### 1. Update Your Exact LinkedIn URL
In [`index.html`](index.html), search for `https://www.linkedin.com/in/abubeker-mohammed` and replace it with your exact LinkedIn profile link.

### 2. Contact Email
Configured as `abumoh187@gmail.com` across all contact buttons, bio details, and `mailto:` links in [`index.html`](index.html).

### 3. Connect Real Email Sending to Contact Form
Use [Formspree](https://formspree.io) to receive submissions directly in your email:
1. Sign up for free at [Formspree.io](https://formspree.io).
2. Create a form and copy your endpoint URL (e.g. `https://formspree.io/f/your_id`).
3. Set the form's action attribute in `index.html`:
   ```html
   <form id="contact-form" action="https://formspree.io/f/your_id" method="POST">
   ```

---

## 🌐 Free 1-Click Deployment

- **GitHub Pages**: Push this directory to a GitHub repository, go to **Settings > Pages**, and select `main` branch.
- **Vercel**: Drag and drop the `personal-portfolio` folder into [vercel.com/new](https://vercel.com/new).
- **Netlify**: Drag and drop into [app.netlify.com/drop](https://app.netlify.com/drop).
