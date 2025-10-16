# How to Use Your Custom Images

You've uploaded reference images from The Big Bang Theory. Here's how to use them in your welcome page.

## ⚠️ IMPORTANT COPYRIGHT NOTICE

**The Big Bang Theory** images (characters, sets, props) are copyrighted by:
- Warner Bros. Television
- CBS Studios

### Legal Options:

1. **Personal/Educational Portfolio**: May fall under "fair use" but it's a gray area
2. **Commercial Use**: Requires official licensing from Warner Bros/CBS
3. **Safe Alternative**: Use the styled CSS door (current implementation)

**Recommendation**: For a professional portfolio that could be used commercially, stick with the themed CSS design or create/commission original artwork.

## If You Choose to Use the Images

### Step 1: Save Your Images

Save your reference images to the `/public/images/` folder:

```bash
# From your project root:
cp /path/to/your/sheldon-image.jpg public/images/sheldon-knocking.jpg
cp /path/to/your/door-image.jpg public/images/penny-door.jpg
```

### Step 2: Update the Welcome Page

Open `pages/index.js` and make these changes:

#### For the Door:

Find line 98-135 and **comment out** the styled door (lines 98-125), then **uncomment** the image section (lines 127-135):

```javascript
// Comment out the styled door:
/*
<div className="relative">
  <div className="w-64 h-96 bg-gradient-to-b from-teal-500...
    ...
  </div>
</div>
*/

// Uncomment the image:
<img
  src="/images/penny-door.jpg"
  alt="Apartment 4B Door"
  className="w-64 h-96 object-cover rounded-lg shadow-2xl"
/>
```

#### For the Character:

Find line 58-71 and **comment out** the emoji (line 59), then **uncomment** the image section (lines 61-71):

```javascript
// Comment out the emoji:
// <div className="text-9xl">🧑‍🔬</div>

// Uncomment the image:
<img
  src="/images/sheldon-knocking.jpg"
  alt="Character knocking"
  className="h-96 w-auto object-contain"
/>
```

### Step 3: Adjust Image Styling

You may need to adjust the image size/position. Edit the `className` properties:

```javascript
// Make image larger:
className="h-[500px] w-auto object-contain"

// Adjust position:
className="absolute left-10 bottom-0 h-96 opacity-60"

// Different fit:
className="w-64 h-96 object-cover" // Crops to fit
className="w-64 h-96 object-contain" // Maintains aspect ratio
```

## Current Implementation (Copyright-Safe)

The current design uses:
- **Teal/turquoise door** matching Penny's apartment color
- **Gold "4B" sign** (Penny's apartment number)
- **Peephole and doorknob** details
- **Scientist emoji** for the character

This is 100% safe to use commercially and looks themed without copyright issues.

## Disclaimer

**I am not a lawyer.** This guide is informational only. For legal advice about using copyrighted images:
- Consult an intellectual property attorney
- Contact Warner Bros. licensing department
- Review fair use guidelines for your jurisdiction

## Alternative Solutions

Instead of using show images, consider:

1. **Commission custom artwork** inspired by the show
2. **Use AI-generated images** (check their terms)
3. **Create your own illustrations**
4. **Use stock photos** styled to match the theme
5. **Keep the CSS design** (current - looks great!)

The current CSS door actually looks professional and avoids all legal issues while maintaining the theme.
