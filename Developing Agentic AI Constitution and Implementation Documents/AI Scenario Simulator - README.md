# AI Scenario Simulator

A browser-based, executive-focused simulator to explore AI transformation scenarios, assess readiness, and compare strategic options. It is designed for rapid, offline-friendly demos and stakeholder workshops.

## What it does
- **Guided scenarios**: Walk leaders through key choices (readiness, risks, investments, governance).
- **Dynamic outputs**: Summaries and recommendations adapt based on inputs.
- **Workshop-ready**: Runs locally in a browser with no backend.

## Files in this repository
- `ai-scenario-simulator.html` — Standalone, experimental entry at repo root.
- `Developing Agentic AI Constitution and Implementation Documents/AI Scenario Simulator - Complete View.html` — Full-featured simulator page.
- `Developing Agentic AI Constitution and Implementation Documents/AI Scenario Simulator - Test.html` — Lightweight testbed for components.
- `Developing Agentic AI Constitution and Implementation Documents/deployment/` — Static demo site with `index.html`, `assets/styles.css`, `assets/script.js`.

## Quick start (local)
1. Ensure you have a modern browser (Chrome, Edge, Safari, Firefox).
2. Start a local server from the project root:

```bash
python3 -m http.server 8080 --directory "/Users/ali/Documents/Cursor_Dev_Projecs /Change Management Agent Institution /"
```

3. Open one of:
   - `http://localhost:8080/ai-scenario-simulator.html` (experimental)
   - `http://localhost:8080/Developing%20Agentic%20AI%20Constitution%20and%20Implementation%20Documents/AI%20Scenario%20Simulator%20-%20Complete%20View.html`
   - `http://localhost:8080/Developing%20Agentic%20AI%20Constitution%20and%20Implementation%20Documents/deployment/index.html` (packaged demo)

## How to use
- Select your organization profile and AI objectives.
- Adjust parameters: readiness score, risk posture, investment level, governance maturity.
- Review generated summary panels (opportunities, risks, readiness gaps, next steps).
- Export or copy the summary to share with stakeholders.

## Configuration
- Visuals and copy are defined in the HTML files themselves (no build step).
- For the packaged demo, edit:
  - `deployment/assets/styles.css` for styles.
  - `deployment/assets/script.js` for behavior and UI bindings.

## Known limitations
- No persistence or backend; page refresh clears state.
- Browser-only calculations; results are illustrative, not guarantees.
- Some pages may request `favicon.ico` and return 404 (harmless). Add one at `deployment/assets/favicon.ico` to silence 404s.

## Troubleshooting
- If the page doesn’t load assets, serve over HTTP rather than opening files directly.
- If styles/scripts 404, confirm paths and URL-encoded spaces in paths (e.g., `%20`).
- Port already in use? Change `8080` to another free port.

## Deployment options
- GitHub Pages, Netlify, Vercel, or any static host.
- See `Developing Agentic AI Constitution and Implementation Documents/deployment/DEPLOYMENT-GUIDE.md` for step-by-step hosting instructions.

## Roadmap ideas
- Save/load scenarios (localStorage).
- Downloadable PDF summaries.
- Pluggable scoring models and sliders.
- Accessibility and localization enhancements.
