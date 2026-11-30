NEXIA VIRTUAL DESK — LOCAL WORKSPACE
====================================

Desktop PC dashboard. Open index.html in a browser. Not for online publishing.

FILES
- index.html   page
- style.css    colours, glass, motion, light/dark
- fonts/       local fonts (works offline)
- script.js    search, clock, WhatsApp, profile launcher
- content.js   EDIT THIS to add or change service boxes

HOW TO OPEN
1. Open this folder in VS Code.
2. Open index.html.
3. Live Server, or drag the file into Chrome / Edge.

HOW TO ADD A WEBSITE
1. Open content.js.
2. Find the box name, for example UIDAI Aadhaar.
3. Inside that box's links list add:

    {
      "title": "Download E-Aadhaar",
      "url": "https://myaadhaarbeta.uidai.gov.in/genericDownloadAadhaar/en"
    }

4. Keep a comma after the previous item. Save. Refresh.

HOW TO ADD A NEW BOX
Copy one complete object in content.js and paste it in the list.
Change title, category, description, keywords, icon and links.
Categories: Education, Kerala Government, Central Government, Vehicle & Transport, Tools, Others

THEME
Use Theme in the top bar. Choice is remembered on this PC.

CHANGE BACKGROUND COLOURS
Open style.css. At the top, inside :root, edit:

  --colour-1: #2C2CE4;
  --colour-2: #1A7B93;
  --colour-3: #A1356D;

Save and refresh. Full steps are in help.html (also linked from the desk).

SHORTCUT
Ctrl K focuses search. Clicking a category clears the search box so that category can open.
