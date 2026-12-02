HOW TO BUILD A STUDY GUIDE WEBSITE
==================================

What is in this folder:
- PROMPT.md    -> The prompt to give your AI agent
- src/         -> Reference source code for the website layout and engine
- assets/      -> Logo files to include if needed
- vercel.json  -> Deployment config (optional)

Steps:
1. Put your subject's syllabus, model question papers, and notes into a folder.

2. Open PROMPT.md, copy all of it, and fill in the <<FILL IN: ...>> lines at the top:
   - Subject name and course code
   - Path to your syllabus/materials folder
   - Path to the reference "src/" folder in this directory
   - Optional: path to "assets/" if you want the logos included

3. Paste the filled-in prompt into your AI coding agent and let it build the website.
   It will create a new folder (e.g. <Subject>_Interactive_Guide/) with index.html inside.

4. Once it finishes, open index.html in your browser to make sure everything loads and works properly.

5. Compress (zip) the entire generated output folder and send the .zip file to me on WhatsApp.
