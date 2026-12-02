# AI Mockups Hub

A lightweight team directory for AI mockups, prototypes, and experiments. Built with React and Vite, with no backend or paid services required. Project entries are kept in `src/data/mockupsData.js`; browser additions are stored locally in `localStorage`.

## Run locally

1. Install Node.js (current LTS) and Git.
2. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/YOUR-ORG/ai-mockups-hub.git
   cd ai-mockups-hub
   ```

3. Install dependencies and start Vite:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add a mockup

Use **Add mockup** to fill in project details. Required fields are title, summary, supervisor, and tools. Open a project to edit it or delete it (deletion asks for confirmation). The generated JSON snippet can be copied into the exported `initialMockups` array in `src/data/mockupsData.js`, then committed and pushed so the whole team receives the entry. Browser-created changes are saved only in that browser's local storage; choose **Restore starter data** to clear local additions and return to the checked-in catalog.

Keep entries descriptive but concise. Add links to hosted demos, repositories, documentation, and model cards. Do not commit model weights or large data files. Small architecture diagrams belong in `public/diagrams/` and should be referenced by a root-relative path such as `/diagrams/atlas-flow.svg`. Mockup images can be uploaded for a browser-local preview (up to 800 KB), or committed to `public/screenshots/` and referenced by path so every teammate can see them. Missing diagram files use the built-in flow preview automatically.

## Catalog schema

Each item in `src/data/mockupsData.js` can include:

```js
{
  id, title, category, summary, description, goal,
  status, // Ready for Demo | In Progress | Archived
  version, supervisor, contributors, tools, updated,
  diagram, modelNotes, datasetNotes,
  links: { repo, demo, docs, modelCard },
}
```

## GitHub workflow

1. Create a feature branch: `git checkout -b add/project-name`.
2. Add the project to `initialMockups` and place any lightweight diagram under `public/diagrams/`.
3. Preview locally with `npm run dev`, then commit and push:

   ```bash
   git add src/data/mockupsData.js public/diagrams
   git commit -m "Add project-name mockup"
   git push -u origin add/project-name
   ```

4. Open a pull request so another team member can review the content and links before merging.

## Deploy to Vercel (free Hobby plan)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, connect the GitHub repository, and import it.
3. Keep the detected Vite settings: build command `npm run build`, output directory `dist`, install command `npm install`.
4. Select **Deploy**. Vercel will provide a public URL and deploy future pushes to the connected branch automatically.

No environment variables or server configuration are needed. Verify a production bundle locally with `npm run build`; preview it with `npm run preview`.

## Project layout

```text
public/diagrams/           Lightweight project diagrams
src/components/            Navigation, cards, filters, and modals
src/data/mockupsData.js    Starter catalog and shared helpers
src/App.jsx                Search, filters, persistence, and page layout
```
