# AI Automation Object Detection

Next.js web application with AI object detection using TensorFlow.js and the COCO-SSD model.

## Features

- 🤖 Real-time object detection in the browser
- 🖼️ Support for image upload and URL input
- 📦 Pre-trained COCO-SSD model (90 object classes)
- 🎨 Modern UI with Tailwind CSS
- ⚡ Built with Next.js 15 and TypeScript
- 🔌 API endpoint for object detection

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/somkheartk/ai-automation-objectdetection.git
cd ai-automation-objectdetection
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Web Interface

1. Upload an image from your computer or paste an image URL
2. Click "Detect Objects" to run AI detection
3. View detected objects with bounding boxes and confidence scores

### API Endpoint

The application includes an API endpoint at `/api/detect`:

```bash
# Check API status
curl http://localhost:3000/api/detect

# Detect objects (example)
curl -X POST http://localhost:3000/api/detect \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "https://example.com/image.jpg"}'
```

## Technology Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **TensorFlow.js**: Machine learning in the browser
- **COCO-SSD**: Pre-trained object detection model
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library

## Detectable Objects

The COCO-SSD model can detect 90 different classes including:
- People
- Animals (dogs, cats, birds, etc.)
- Vehicles (cars, trucks, buses, etc.)
- Common objects (chairs, tables, laptops, etc.)

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
ai-automation-objectdetection/
├── app/
│   ├── api/
│   │   └── detect/
│   │       └── route.ts          # API endpoint for object detection
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page with detection UI
├── public/                        # Static files
├── .gitignore
├── next.config.js                 # Next.js configuration
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ตัวอย่าง Next.js พร้อม API สำหรับ AI Object Detection

แอปพลิเคชันนี้เป็นตัวอย่างการพัฒนา web ด้วย Next.js ที่รวมกับ API สำหรับการตรวจจับวัตถุด้วย AI โดยใช้ TensorFlow.js และโมเดล COCO-SSD

### คุณสมบัติ

- ตรวจจับวัตถุแบบ real-time ในเบราว์เซอร์
- รองรับการอัพโหลดรูปภาพและใส่ URL
- ใช้โมเดล COCO-SSD ที่สามารถตรวจจับวัตถุได้ 90 ประเภท
- UI ที่ทันสมัยด้วย Tailwind CSS
- สร้างด้วย Next.js 15 และ TypeScript
- มี API endpoint สำหรับการตรวจจับวัตถุ