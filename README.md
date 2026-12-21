<div align="center">

# Somu Maity — Personal Portfolio

**Software Developer · Full-Stack Engineer · BCA Student**

An interactive, editorial personal portfolio showcasing my projects, animated Education & Experience flow, live GitHub activity, skills, and contact—crafted in a crisp **White & Black monochrome** palette (`Fraunces`, `DM Sans`, and `JetBrains Mono`) and deployed automatically to **GitHub Pages**.

<p>
  <a href="https://somu5coder.github.io/PortFolio/">
    <img src="https://img.shields.io/badge/Live_Portfolio-somu5coder.github.io-0a0a0a?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/Somu5coder">
    <img src="https://img.shields.io/badge/GitHub-Somu5coder-262626?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
  </a>
  <a href="mailto:somumaity05@gmail.com">
    <img src="https://img.shields.io/badge/Email-somumaity05%40gmail.com-404040?style=for-the-badge&logo=gmail&logoColor=white" alt="Email Somu Maity" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animated-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Bun-Package_Manager-000000?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
</p>

</div>

---

## Highlights & Features

- **Monochrome White & Black Editorial Design** — Crisp pure white canvas (`#ffffff` & `#fafafa`), pure black typography and motion graphics (`#0a0a0a`), and paired `Fraunces` italic serif, `DM Sans`, and `JetBrains Mono` fonts.
- **Arch-Framed Coder Hero & Black Orbital Animations** — Monochrome studio computer/coder photograph inside a rotating conic-border arch frame, animated black SVG orbital rings, pointer spotlight, and continuous marquee ticker.
- **Animated Education & Experience Flow** — Scroll-linked vertical ink flow line with alternating expandable cards covering **SkillMe** (Flutter Developer Intern), **Marwadi University** (BCA 2024–2027), and **Jogamaya Memorial Institute**.
- **Live GitHub Contribution Heatmap** — Fetches real daily contribution history for `@Somu5coder` with `Full year / 6 months / 90 days` range filters, live stats, and monochrome white-to-black squares.
- **Alternating Project Case Studies** — Custom animated monochrome SVG/CSS visuals for **CodeFace**, **Frame6**, **RecipeRadar**, and **Supplio** with expandable case study drawers and direct GitHub links.
- **Skills Panels & Validated Contact Section** — Categorized skill panels with a high-contrast black focus card, copy-email button, social directory, and collapsible validated message form.

---

## Featured Projects

| Project | Category | Stack | Description | Repository |
| --- | --- | --- | --- | --- |
| **CodeFace** | Full-Stack | PHP 8+, JavaScript, CSS3, MySQL/SQLite, Docker | Real-time coding practice, structured learning, and pair-programming platform built with zero external frameworks. | [Somu5coder/CodeFace](https://github.com/Somu5coder/CodeFace) |
| **Frame6** | Web Studio | TypeScript, React, Vite, Express, Tailwind CSS | Browser-based video editor studio with multi-scene storyboards, timeline controls, and direct export. | [Somu5coder/Frame6](https://github.com/Somu5coder/Frame6) |
| **RecipeRadar** | Mobile App | Dart, Flutter, TheMealDB API | Cross-platform recipe discovery & meal-planning app featuring a 3D Book of Recipes intro, offline fallback, calorie calculator, dark mode, and 6-digit OTP login. | [Somu5coder/ReceipeRadar](https://github.com/Somu5coder/ReceipeRadar) |
| **Supplio** | Full-Stack | Full-Stack, JS/TS, Database, Responsive UI | Modern supply management and inventory workflow platform for tracking stock, orders, and supplier operations. | [Somu5coder/supplio](https://github.com/Somu5coder/supplio) |

> **Note:** If `Supplio` is currently a private repository, switch its visibility to public on GitHub so visitors can open the link directly.

---

## Experience & Education

### Experience
- **SkillMe** — *Flutter Developer Intern* (1 Month, Remote)  
  Designed and built **RecipeRadar**, a cross-platform Flutter & Dart recipe discovery and meal-planning app with TheMealDB API integration, offline fallback, weekly meal planner, calorie calculator, dark mode, 3D book opening intro, and 6-digit OTP authentication.
- **Marwadi University** — *BCA Student* (2024 – 2027)  
  Focused on computer science fundamentals, databases, data analytics, web technologies, and system design while building full-stack and mobile projects.

### Education
- **Marwadi University** — *Bachelor of Computer Application (BCA)* · 2024 – 2027 *(Pursuing)*
- **Jogamaya Memorial Institute**, Singur, West Bengal — *Higher Secondary & Secondary Education* · CISCE (ICSE & ISC)

---

## Skills & Toolkit

| Category | Technologies |
| --- | --- |
| **01 Languages** | Python, Java, C, C#, PHP |
| **02 Frontend & Web** | HTML, CSS, JavaScript |
| **03 Frameworks** | Flask, Laravel |
| **04 Application Development** | Flutter, Kotlin |
| **05 Data** | MySQL, SQLite3, DBMS |
| **06 Project Work** | Academic projects, Personal projects |
| **07 Areas of Interest** | Frontend / Backend / Application development / Database management |

---

## Project Structure

```text
PortFolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated Bun build & GitHub Pages deployment
├── public/
│   ├── .nojekyll               # Prevents GitHub Pages from ignoring assets
│   └── assets/portfolio/       # Contact illustration
├── src/
│   ├── assets/images/          # Bundled portrait, campus & project visuals
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── ParticleCanvas.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── TechIcons.tsx
│   ├── data/
│   │   └── portfolioData.ts    # Single source of truth for all profile content
│   ├── App.tsx
│   ├── index.css               # Tailwind v4 theme tokens & keyframes
│   └── main.tsx
├── index.html                  # Document metadata & Google Fonts
├── package.json
├── tsconfig.json
└── vite.config.ts              # Relative base './' for GitHub Pages subpaths
```

---

## Local Development

**Prerequisites:** [Bun](https://bun.sh/) installed on your machine.

```bash
# 1. Clone the repository
git clone https://github.com/Somu5coder/PortFolio.git
cd PortFolio

# 2. Install dependencies
bun install

# 3. Start the local dev server (http://localhost:3000)
bun run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Starts the Vite development server on port `3000` |
| `bun run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `bun run build` | Creates the production bundle inside `./dist` |
| `bun run preview` | Serves the built `./dist` folder locally to verify before deploying |

---

## GitHub Pages Deployment

This repository deploys automatically using **`.github/workflows/deploy.yml`** (powered by Bun):

1. Keep **only** `.github/workflows/deploy.yml` in `.github/workflows/` (any extra `static.yml` workflow will conflict with the `"pages"` concurrency group and serve unbuilt source files).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `bun install` → `bun run build` → uploads `./dist` → deploys live to:
   `https://somu5coder.github.io/PortFolio/`

---

## Contact

- **Name:** Somu Maity
- **Location:** Singur, West Bengal, India
- **Email:** [somumaity05@gmail.com](mailto:somumaity05@gmail.com)
- **Phone:** +91 8272986795
- **GitHub:** [@Somu5coder](https://github.com/Somu5coder)

---

<div align="center">
  Designed &amp; built with ♥ by <strong>Somu Maity</strong>
</div>
