# Welcome Page Setup Guide

## Overview
The enhanced door intro sequence is now fully implemented with cinematic transitions, Easter eggs, and sound support!

## ✅ What's Been Implemented

### Core Features
- **Three-knock sequence** with progressive dialogue
- **Cinematic intro** with "In the beginning..." text animation
- **Elevator transition** with sequential floor lighting (Backend → Cloud → Data → Portfolio)
- **Mouse parallax effect** on background (3D depth)
- **Random quote rotation** (shows different quote on each load)

### Interactive Elements
- **Skip intro button** (appears after first knock)
- **Mute toggle** (top-right corner)
- **Bazinga mode** (Press Ctrl+B or Cmd+B for confetti + instant skip)
- **Whiteboard Easter egg** (appears after 2nd knock)
- **Raj Easter egg** (Press Shift+R)
- **Hover tooltip** on door ("You've violated the roommate agreement")

### Visual Polish
- Door knob glow on hover
- Radial glow burst on each knock
- TV grain overlay (very subtle)
- Smooth animations throughout
- Yellow (#FFB703) accent color matching Big Bang Theory theme

## 🎵 Audio Setup Required

The page expects audio files in the `/public/sounds/` directory. Create this folder and add:

```
/public/sounds/
  ├── knock.mp3          # Door knocking sound (plays on each click)
  ├── door-open.mp3      # Door opening creak
  ├── elevator-ding.mp3  # Elevator arrival sound
  ├── ambient.mp3        # Background hallway ambience (loops)
  └── bazinga.mp3        # For Ctrl+B shortcut
```

### Where to Find Royalty-Free Sounds

1. **Freesound.org** - Search for:
   - "door knock"
   - "door creak open"
   - "elevator ding"
   - "hallway ambience"

2. **Pixabay Sounds** - royalty-free audio library

3. **Zapsplat** - free sound effects

**Note:** The page will work without audio files (sounds will simply not play). All visual interactions work independently.

## 🖼️ Background Image Setup

Place your hallway/door image at:
```
/public/images/hallway-background.jpg
```

**Recommended specs:**
- Resolution: 1920x1080 or higher
- Aspect ratio: 16:9
- Format: JPG or PNG
- Subject: Apartment hallway or door closeup

## 🎬 User Flow

1. **Page loads** → Random quote appears for 2.5s
2. **First knock** → "Knock, knock, knock... Penny!" + Skip button appears
3. **Second knock** → Same dialogue + Whiteboard equation appears
4. **Third knock** → "She's not answering... let's check out my lab instead."
5. **Door opens** → Sparkle animation
6. **Cinematic intro** → "In the beginning, there was code..." text
7. **Elevator sequence** → Floors light up sequentially (2 seconds total)
8. **Navigation** → Routes to `/projects`

Total time: ~8 seconds (or instant with Skip button)

## 🎮 Easter Eggs & Shortcuts

| Action | Result |
|--------|--------|
| `Ctrl+B` / `Cmd+B` | Bazinga mode - confetti + instant skip |
| `Shift+R` | Raj's observatory message |
| Hover over door | "Roommate agreement" tooltip |
| Each page load | Different random quote |

## 🎨 Customization Options

### Change Dialogue
Edit lines 131-134 in `/pages/index.js`:
```javascript
if (newClicks === 1 || newClicks === 2) {
  setCurrentDialogue("Knock, knock, knock... Penny!")
} else if (newClicks === 3) {
  setCurrentDialogue("She's not answering... let's check out my lab instead.")
}
```

### Change Elevator Floors
Edit lines 406-410 in `/pages/index.js`:
```javascript
{ floor: 1, label: 'Backend' },
{ floor: 2, label: 'Cloud' },
{ floor: 3, label: 'Data' },
{ floor: 4, label: 'Portfolio Unlocked' },
```

### Add More Quotes
Edit lines 9-15 in `/pages/index.js`:
```javascript
const SHELDON_QUOTES = [
  "Your custom quote here",
  // Add more...
]
```

## 🚀 Testing

1. **Visit** `http://localhost:3000`
2. **Test all interactions:**
   - Click door 3 times
   - Try skip button
   - Press Ctrl+B
   - Press Shift+R
   - Toggle mute
   - Hover over door

## 📱 Responsive Behavior

The page is responsive and works on mobile, though the full experience is optimized for desktop (1024px+).

## 🐛 Troubleshooting

**Issue:** Sounds not playing
- Check browser console for errors
- Verify audio files exist in `/public/sounds/`
- Try unmuting (click speaker icon)
- Check browser autoplay policies

**Issue:** Background image not showing
- Verify image exists at `/public/images/hallway-background.jpg`
- Check image path spelling/capitalization

**Issue:** Keyboard shortcuts not working
- Make sure page has focus (click on it first)
- Try both Ctrl and Cmd for Bazinga mode

## 🎯 Next Steps

1. Add your background image
2. (Optional) Add audio files for full experience
3. Customize dialogue/quotes to your preferences
4. Test all interactions
5. Enjoy your cinematic portfolio intro!

---

**Note:** All copyrighted content (audio, images) must be properly licensed or replaced with original/royalty-free alternatives.
