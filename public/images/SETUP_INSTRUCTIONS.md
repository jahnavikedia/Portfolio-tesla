# Setup Instructions for Welcome Page Images

## Required Image

To use the actual Big Bang Theory hallway and door as your landing page, you need to add the background image:

### Step 1: Save Your Hallway Image

1. Save your hallway/door image from the show as:
   ```
   /public/images/hallway-background.jpg
   ```

2. The image should show the full hallway with Penny's door (4B) visible

### Step 2: Adjust Door Position (Optional)

The clickable door area is currently set to:
- Width: `w-80` (320px)
- Height: `h-[500px]` (500px)
- Position: Centered on screen

If your door appears in a different position in your background image, you can adjust the positioning in `/pages/index.js`:

```javascript
// Find this section around line 81:
<div className="w-80 h-[500px] relative">

// Adjust these values to match your door's position:
// - Change width: w-80, w-64, w-96, etc.
// - Change height: h-[400px], h-[600px], etc.
// - Add positioning: absolute top-[X] left-[Y] if needed
```

### Step 3: Test

1. Start the development server: `npm run dev`
2. Open `http://localhost:3000`
3. You should see your hallway background
4. Click on the door area (it will have a subtle yellow glow on hover)
5. Click 3 times to trigger the "Knock, knock, knock... Penny!" sequence

## Image Format Notes

- **Recommended format**: JPG (for photographs)
- **Alternative format**: PNG (if you need transparency)
- **Recommended size**: 1920x1080 or higher for best quality
- **File size**: Keep under 2MB for fast loading

## Copyright Notice

⚠️ **IMPORTANT**: The Big Bang Theory images (including the hallway, door, and character images) are copyrighted by Warner Bros Television and CBS.

**For Personal Portfolio Use**:
- May fall under "fair use" for educational/portfolio purposes
- Consult with a lawyer if uncertain
- Consider adding a disclaimer on your site

**For Commercial Use**:
- You MUST obtain proper licensing from Warner Bros/CBS
- Do not use copyrighted images without permission

**Copyright-Safe Alternative**:
- Use the CSS-styled door version (see git history)
- Or create your own similar design inspired by the show

## Fallback Behavior

If the image doesn't load (file not found or wrong path), the page will show a gradient background as fallback.

To test the fallback:
1. Temporarily remove or rename the image file
2. Refresh the page
3. You should see a dark gradient instead
