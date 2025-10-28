# Avontade Change Management Institute

A practical, AI-enabled initiative to help organizations navigate workforce transformation in the age of artificial intelligence. This repository aggregates the strategic plans, constitutions, frameworks, scenario simulators, and deployment assets that compose the minimum viable product (MVP) for the Institute.

## Key Components
- **Strategic Plans and Frameworks**: Core roadmaps and specifications for establishing and scaling the Institute.
- **Agentic AI Constitution**: Governance, roles, and ethical foundations for AI-enabled operations.
- **AI Scenario Simulator**: Executive-focused scenario tools for assessing AI readiness and strategy options.
- **Deployment Assets**: Ready-to-serve static site with styles and scripts for demos and stakeholder communication.
- **Reskilling Resources**: Reference materials supporting workforce upskilling and change enablement.

## Repository Structure
- `Agentic Automation Roles/` — Role definitions and process design artifacts.
- `Developing Agentic AI Constitution and Implementation Documents/` — Primary documentation set:
  - `Agentic AI Constitution for the AI-Enabled Change Management Institute.md`
  - `Avontade Change Management Institute - Master Framework.md`
  - `Avontade Change Management Institute - MVP Framework.md`
  - `Change Management Institute Development Plan.md`
  - `Implementation Roadmap for Change Management Institute.md`
  - `MVP Component 1/2 docs` and supporting materials
  - `deployment/` — Static site for demos
- `ai-scenario-simulator.html` — Standalone simulator artifact (experimental).
- `Reskilling_for_the_AI_Economy_...pdf` — Reference whitepaper.

## Getting Started
1. Ensure you have a modern browser (Chrome, Edge, Safari, or Firefox).
2. To preview the static demo site:
   - Open `Developing Agentic AI Constitution and Implementation Documents/deployment/index.html` in your browser, or
   - Use a simple local server:

```bash
# macOS or Linux
python3 -m http.server 8080 --directory "Developing Agentic AI Constitution and Implementation Documents/deployment"
# Windows (PowerShell)
python -m http.server 8080 --directory "Developing Agentic AI Constitution and Implementation Documents/deployment"
```

Then visit `http://localhost:8080`.

## AI Scenario Simulator
- Quick-start: open `ai-scenario-simulator.html` directly in your browser for the latest experimental view.
- Complete demo pages also exist in `Developing Agentic AI Constitution and Implementation Documents/` as `AI Scenario Simulator - *.html`.

## Deployment
See `Developing Agentic AI Constitution and Implementation Documents/deployment/README.md` and `DEPLOYMENT-GUIDE.md` for instructions to host the static site (e.g., GitHub Pages, Netlify, Vercel, S3 + CloudFront).

## Contributing
- Propose changes via pull requests.
- Keep narrative docs in Markdown; use clear headings and short sections.
- Place static assets (images, css, js) under `deployment/assets/`.

## License
Unless otherwise noted in file headers, documentation is released under the Creative Commons Attribution 4.0 International (CC BY 4.0). Code in `deployment/` is provided under the MIT License. If you need a different license, open an issue to discuss.

## Acknowledgments
- Inspired by ongoing global efforts in AI reskilling and responsible adoption.
- Includes materials from internal planning and publicly available references credited within files.
