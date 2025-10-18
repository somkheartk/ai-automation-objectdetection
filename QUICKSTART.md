# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- Next.js 15
- React 19
- TensorFlow.js
- COCO-SSD model
- Tailwind CSS
- TypeScript

### Step 2: Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Step 3: Try It Out!

1. Open your browser and go to `http://localhost:3000`
2. Wait for the AI model to load (first time may take a few seconds)
3. Upload an image or enter an image URL
4. Click "Detect Objects"
5. See the detected objects with bounding boxes!

## 📸 Testing the App

### Method 1: Upload a Local Image

1. Click "Choose File"
2. Select an image from your computer
3. Click "Detect Objects"

### Method 2: Use an Image URL

Try these example URLs (if accessible):

```
https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg
```

Or use any publicly accessible image URL.

### Method 3: Use Test Images

Place test images in the `public/examples/` directory and reference them:

```
http://localhost:3000/examples/your-image.jpg
```

## 🎯 What Can It Detect?

The COCO-SSD model can detect 90 different object classes:

**People & Animals:**
- person, dog, cat, bird, horse, sheep, cow, elephant, bear, zebra, giraffe

**Vehicles:**
- bicycle, car, motorcycle, airplane, bus, train, truck, boat

**Common Objects:**
- chair, sofa, bed, dining table, laptop, mouse, keyboard, cell phone, book, clock

**And many more!**

## 🔧 Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📋 Project Structure Overview

```
ai-automation-objectdetection/
├── app/
│   ├── api/detect/         # API endpoint
│   ├── page.tsx            # Main page with UI
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/             # Reusable components
├── public/                 # Static files
└── package.json            # Dependencies
```

## 🎨 Customization Tips

### Change Colors

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
      },
    },
  },
}
```

### Modify Detection Threshold

In `app/page.tsx`, you can filter predictions by confidence score:

```typescript
const predictions = await model.detect(imageRef.current)
const filteredPredictions = predictions.filter(p => p.score > 0.5) // Only show 50%+ confidence
```

### Add More Features

- Save detection results
- Export as JSON
- Batch processing
- Video detection (coming soon)

## 🐛 Troubleshooting

### Model Loading Issue
**Problem:** Model takes too long to load
**Solution:** The COCO-SSD model is ~13MB. First load will take time. It will be cached afterward.

### Image Not Loading
**Problem:** Image URL doesn't work
**Solution:** 
- Make sure the URL is publicly accessible
- Check if the image allows CORS
- Try uploading from your computer instead

### Detection Not Working
**Problem:** "Detect Objects" button is disabled
**Solution:**
- Wait for the model to finish loading
- Make sure you've uploaded or entered an image URL
- Check browser console for errors

### Build Errors
**Problem:** Build fails
**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

## 📚 Next Steps

1. **Read the Full Documentation**
   - `README.md` - Complete documentation (English)
   - `USAGE_TH.md` - Thai language guide
   - `API_EXAMPLES.md` - API usage examples

2. **Explore the Code**
   - Check out `app/page.tsx` for the main UI logic
   - Look at `app/api/detect/route.ts` for the API implementation

3. **Deploy Your App**
   - Deploy to Vercel (recommended)
   - Deploy to Netlify
   - Deploy to your own server

4. **Extend Functionality**
   - Add user authentication
   - Store detection history
   - Add more AI models
   - Create a mobile app

## 🌟 Tips for Best Results

1. **Use Good Quality Images**
   - Clear, well-lit photos work best
   - Higher resolution = better detection

2. **Single Object vs Multiple Objects**
   - The model works well with both
   - Multiple objects may take slightly longer

3. **Object Size**
   - Objects should be reasonably sized in the image
   - Very small objects may not be detected

4. **Supported Formats**
   - JPG, PNG, WebP
   - Most common image formats work

## 🚀 Performance Tips

1. **First Load**
   - Model downloads ~13MB on first load
   - Subsequent loads use browser cache

2. **Optimize Images**
   - Resize large images before upload
   - Recommended max: 2000x2000 pixels

3. **Browser Support**
   - Works best on Chrome, Firefox, Safari
   - Requires WebGL support

## 📞 Need Help?

- Check the documentation files
- Look at code comments
- Open an issue on GitHub
- Check TensorFlow.js documentation

## 🎉 You're Ready!

Start detecting objects in your images with AI!

```bash
npm run dev
```

Then open `http://localhost:3000` and have fun! 🎨🤖
