# Sateesh Kumar — portfolio
Use Node.js 22 or newer. Extract the ZIP, open the folder containing package.json in a terminal and run `npm start`. Visit http://localhost:3000. No packages or tokens required.

## Publishing
Push the extracted folder contents to a GitHub repository. For the full app, connect that repository to a Node.js web service such as Render. Use build command `node --check server.js`, start command `npm start` and automatic deployment from main. The host supplies PORT. No private files or credentials belong in public/. Your phone, email and PDF will be public.
For GitHub Pages alone, publish only the contents of public/ at the site root. This runs the static version with browser GitHub requests. Pages does not execute server.js.

## Editing
Change contact details in public/profile.json and the fallback text in public/index.html. Replace public/resume.pdf to update the PDF. Edit featured project descriptions in public/app.js and screenshots in public/shots. Public original repository names refresh every ten minutes via GET /api/projects. If GitHub fails, the app uses stale data or tries a browser request. Featured projects remain available offline. GET /api/profile serves contacts and GET /api/resume serves the PDF. No public edit endpoint is exposed.

Curves in public/data.js use the NMOS Id_Vg_REFERENCE_des.plt sweep at 1 V drain bias and the TFET REFERENCE_des.log sweep at 0.5 V. Device animations are conceptual. Original image paths are in the files array.
