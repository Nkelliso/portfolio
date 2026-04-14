# Nathan KM — Geospatial Analysis Portfolio

Professional portfolio website for geospatial analysis and civil engineering projects. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools.

## Live Site

After deployment: `https://nkelliso.github.io/portfolio/` (or your custom domain)

---

## 5-Minute GitHub Pages Setup

### Step 1: Create the Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `portfolio` (or any name you want)
3. Set to **Public**
4. Click **Create repository**

### Step 2: Upload Your Files

**Option A — Upload via GitHub.com (easiest, no Git required):**

1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL these files into the upload area:
   - `index.html`
   - `project-detail.html`
   - `style.css`
   - `projects.js`
3. Create a folder called `images/` and upload your project screenshots into it
4. Click **Commit changes**

**Option B — Using Git from terminal:**

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Nkelliso/portfolio.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages** (left sidebar)
2. Under "Source", select **Deploy from a branch**
3. Branch: **main**, Folder: **/ (root)**
4. Click **Save**
5. Wait 1-2 minutes, then visit your site URL shown at the top of the Pages settings

### Step 4: Add Your Images

Create an `images/` folder in your repo and upload these files (matching the filenames in `projects.js`):

```
images/
├── rwanda-pipeline-thumb.png
├── rwanda-pipeline-overview.png
├── rwanda-pipeline-3d.png
├── rwanda-pipeline-section.png
├── uvm-elevation-thumb.png
├── uvm-elevation-3d.png
├── uvm-elevation-2d.png
├── uvm-runoff-thumb.png
└── uvm-runoff-overlay.png
```

**Image sizing tips:**
- Thumbnails (homepage cards): crop to roughly **600×400px**
- Gallery images (detail pages): any size, but keep under **1.5MB** each for fast loading
- Format: `.png` or `.jpg` — use `.jpg` for photos, `.png` for screenshots with text

The site handles missing images gracefully — placeholder boxes appear with the image description until you add the real files.

---

## How to Add a New Project

You only need to edit **one file**: `projects.js`

### 1. Open `projects.js`

### 2. Copy this template and paste it at the end of the `projects` array (before the closing `];`):

```javascript
  {
    id: "your-project-slug",          // URL-safe ID, no spaces
    title: "Full Project Title",
    shortTitle: "Card Title",          // Shorter version for homepage cards
    date: "Month Year",
    status: "Completed",               // or "In Progress — details"
    location: "Where",
    thumbnail: "images/your-thumb.png",
    summary: "One-sentence summary for the homepage card.",
    description: [
      "First paragraph of detailed description.",
      "Second paragraph.",
      "Third paragraph (optional)."
    ],
    tools: ["Tool 1", "Tool 2"],
    outcomes: [
      "Key outcome 1",
      "Key outcome 2",
      "Key outcome 3"
    ],
    images: [
      { src: "images/your-image-1.png", alt: "Description of image 1" },
      { src: "images/your-image-2.png", alt: "Description of image 2" }
    ]
  }
```

### 3. Add your images to the `images/` folder

### 4. Commit and push — the site updates automatically

---

## File Structure

```
portfolio/
├── index.html            ← Homepage
├── project-detail.html   ← Project detail template (shared by all projects)
├── style.css             ← All styling + CSS variables for theming
├── projects.js           ← Project data + rendering engine
├── images/               ← Your screenshots and maps
│   ├── rwanda-pipeline-thumb.png
│   ├── ...
└── README.md             ← This file
```

## Customizing the Theme

Open `style.css` and edit the CSS variables at the top:

```css
:root {
  --navy:    #001f3f;     /* Header & hero background */
  --steel:   #3a7ca5;     /* Links, dates, accents */
  --teal:    #1a936f;     /* Buttons, highlights */
  --bg:      #f5f6f8;     /* Page background */
  --bg-card: #ffffff;     /* Card background */
  --text:    #1e293b;     /* Body text */
}
```

Change these values and the entire site updates.

---

## Quick Checklist Before Sharing

- [ ] All project images uploaded to `images/`
- [ ] Project descriptions reviewed for typos
- [ ] Email and LinkedIn links work
- [ ] Site loads on mobile (test by resizing browser)
- [ ] GitHub Pages is enabled and site is live
- [ ] URL added to resume and LinkedIn profile
