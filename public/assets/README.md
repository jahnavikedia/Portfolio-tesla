# Assets Directory

## 📄 Resume PDF

**Add your resume here:**

Place your resume PDF file at:
```
public/assets/JahnaviKedia_Resume.pdf
```

Or update the filename in [components/NavBar.js](../../components/NavBar.js) to match your file name.

### Recommended Resume Format:
- **Filename:** `YourName_Resume.pdf`
- **Size:** Keep under 2MB for fast loading
- **Format:** PDF only

### If you don't have a resume yet:

The navbar will show a "Resume" button, but it will 404 until you add the file. You can either:
1. Add your PDF here
2. Remove/comment out the resume button in NavBar.js
3. Link to an external URL (Google Drive, LinkedIn, etc.)

---

## 🖼️ Other Assets

You can add other assets here:
- **Images:** Logo, profile photo, project screenshots
- **Documents:** Certificates, portfolios
- **Media:** Videos, audio clips (for easter eggs!)

### Example Structure:
```
public/assets/
├── JahnaviKedia_Resume.pdf
├── profile-photo.jpg
├── certificates/
│   └── aws-certified.pdf
└── sounds/
    └── bazinga.mp3
```

All files in `public/` are accessible at the root URL.

Example: `public/assets/logo.png` → `https://yoursite.com/assets/logo.png`
