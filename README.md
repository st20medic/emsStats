# Lincoln EMS Monthly Statistics Graphic Generator

An internal tool for **Lincoln Emergency Medical Services** staff. Enter monthly call statistics and download a square social-media graphic for the Lincoln EMS Facebook page. The same image can also be used on [www.lincolnems.com](http://www.lincolnems.com).

Nothing is stored on a server. The page runs entirely in the browser on your computer. There is no login and no database.

## What it produces

A **1080 × 1080 PNG** with:

- Lincoln EMS branding
- Month and year
- Total 911 calls and miles driven
- Twelve call-type category counts in a 4×3 card grid
- Website, West Virginia map, and the footer lines **EVERY DAY / MAKING A DIFFERENCE / SERVING LINCOLN COUNTY**

### Reporting categories

1. Chest Pain  
2. Breathing Problems  
3. Trauma / Injuries  
4. Motor Vehicle / ATV Accidents  
5. Stroke / Neurological  
6. Cardiac Arrests  
7. Diabetic Emergencies  
8. Overdoses  
9. Behavioral Health  
10. Public Assists  
11. Other Medical  
12. Other EMS Responses  

The older **Falls** category is retired. Category totals do not have to equal Total 911 Calls.
The downloaded file is only the graphic — not the form, buttons, or browser chrome. The filename looks like:

`lincoln-ems-september-2026-statistics.png`

## Run it locally

Do **not** double-click `index.html`. Opening the file directly can prevent the image from downloading.

You need a simple local web server. Python is a good choice on all three desktop platforms:

- **Mac:** Python 3 is included on most Macs. If `python3` is missing, install it from [python.org](https://www.python.org/downloads/).
- **Windows:** Python is not always installed. Download it from [python.org](https://www.python.org/downloads/) and, during setup, check **Add python.exe to PATH**. On Windows the command is often `python` instead of `python3`.
- **Linux:** Python 3 is included on most distributions. If it is missing, install it with your package manager (for example `sudo apt install python3` on Debian/Ubuntu).

1. Open a terminal:
   - **Mac:** Terminal (in Applications → Utilities)
   - **Windows:** Command Prompt or PowerShell
   - **Linux:** Terminal
2. Go to this project folder (after cloning, or wherever you keep the files):

   **Mac / Linux:**

   ```bash
   cd path/to/emsStats
   ```

   **Windows:**

   ```bat
   cd path\to\emsStats
   ```

3. Start the server.

   **Mac / Linux:**

   ```bash
   python3 -m http.server 8080
   ```

   **Windows:**

   ```bat
   python -m http.server 8080
   ```

   If `python` is not recognized, try `python3 -m http.server 8080`.
4. In a browser, open:
   [http://localhost:8080/](http://localhost:8080/)
5. Leave the terminal open while you use the page. When you are finished, press `Ctrl+C` in the terminal to stop the server.

If port 8080 is already in use, try `python3 -m http.server 8081` and open [http://localhost:8081/](http://localhost:8081/).

After the first visit, the page works without internet. Fonts and images are stored in this folder.

## How to create a monthly graphic

1. Choose the **Month** and **Year**.
2. Type whole numbers only. Negatives are not allowed. Blank fields show as `0` on the graphic.
3. Watch the **Preview** on the right. It updates as you type.
4. Optionally click **Generate Graphic** to refresh the preview.
5. Click **Download Image** and save the PNG.
6. Post that file to Facebook (or use it on the website).

**Total Calls** does not have to equal the sum of the categories. **Miles Driven** is independent of all call counts.

**Reset** clears the form back to the current month/year and zeros, and forgets the saved numbers.

If you refresh the page by accident, your last entries come back automatically (saved in the browser under `lems-monthly-stats-v2`). Reset is the way to start over on purpose.

If you previously used the 10-category version, the page migrates once: it keeps month, year, Total Calls, and Miles Driven, zeros the 12 new category fields, and asks you to re-enter category counts under the updated classifications. Old Falls / MVC / Stroke values are not auto-mapped into the new categories.

## Replacing images later

Swap these files in `assets/images/` without changing code:

| File                         | Purpose                             |
| ---------------------------- | ----------------------------------- |
| `lincoln-ems-logo.png`       | Logo on the generated graphic       |
| `lincoln-ems-logo-white.png` | White logo in the page header       |
| `wv-mountains.jpg`           | Mountain background                 |
| `west-virginia-heart.png`    | West Virginia silhouette with heart |

Keep the same file names. Then hard-refresh the browser so it does not keep an old cached image: `Cmd+Shift+R` on a Mac, or `Ctrl+Shift+R` on Windows and Linux.

## Adding or renaming statistics

Call-type fields and graphic cards both come from one list in `js/config.js` (`CATEGORIES`). Add, remove, rename, or reorder items there. Primary numbers (total calls and miles driven) are in `PRIMARY_STATS` in the same file. Category icons are drawn from `js/icons.js` (referenced by the `icon` key on each category).

## Project layout

```text
emsStats/
├── index.html
├── README.md
├── DEVELOPMENT_JOURNAL.md
├── css/styles.css
├── js/
│   ├── app.js                 form, save/restore, download
│   ├── graphic-renderer.js    1080×1080 canvas graphic
│   ├── config.js              months, stats, image paths
│   ├── icons.js               category / primary-stat icons
│   └── canvas-utils.js        canvas helpers
└── assets/
    ├── images/
    └── fonts/
```
