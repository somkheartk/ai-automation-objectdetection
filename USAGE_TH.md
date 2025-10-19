# คู่มือการใช้งาน AI Object Detection

## คำอธิบาย

แอปพลิเคชันนี้เป็นตัวอย่างการพัฒนา web application ด้วย Next.js ที่รวมกับ API สำหรับการตรวจจับวัตถุด้วย AI (Object Detection) โดยใช้ TensorFlow.js และโมเดล COCO-SSD

## ฟีเจอร์หลัก

- ✅ ตรวจจับวัตถุแบบ real-time ในเบราว์เซอร์
- ✅ รองรับการอัพโหลดรูปภาพจากคอมพิวเตอร์
- ✅ รองรับการใส่ URL รูปภาพ
- ✅ แสดงกรอบ (bounding box) รอบวัตถุที่ตรวจพบ
- ✅ แสดงความมั่นใจ (confidence score) ของการตรวจจับ
- ✅ สามารถตรวจจับวัตถุได้ 90 ประเภท
- ✅ มี API endpoint สำหรับการเชื่อมต่อกับระบบอื่น

## วิธีการติดตั้ง

### 1. Clone โปรเจค

```bash
git clone https://github.com/somkheartk/ai-automation-objectdetection.git
cd ai-automation-objectdetection
```

### 2. ติดตั้ง dependencies

```bash
npm install
```

### 3. รันเซิร์ฟเวอร์สำหรับพัฒนา

```bash
npm run dev
```

### 4. เปิดเบราว์เซอร์

ไปที่ [http://localhost:3000](http://localhost:3000)

## วิธีการใช้งาน

### การตรวจจับวัตถุผ่านหน้า Web

1. **อัพโหลดรูปภาพ**
   - คลิก "Choose File" เพื่อเลือกรูปภาพจากคอมพิวเตอร์
   - หรือป้อน URL รูปภาพในช่อง "Or enter image URL"

2. **กดปุ่ม "Detect Objects"**
   - รอให้โมเดล AI ประมวลผลรูปภาพ
   - ระบบจะแสดงกรอบสีเขียวรอบวัตถุที่ตรวจพบ

3. **ดูผลลัพธ์**
   - ชื่อวัตถุที่ตรวจพบ
   - ระดับความมั่นใจ (เปอร์เซ็นต์)
   - ตำแหน่งของวัตถุในรูป

### การใช้งาน API

API endpoint พร้อมใช้งานที่ `/api/detect`

#### ตรวจสอบสถานะ API

```bash
curl http://localhost:3000/api/detect
```

**Response:**
```json
{
  "status": "Object Detection API is running",
  "model": "COCO-SSD",
  "version": "1.0.0",
  "endpoint": "/api/detect",
  "methods": ["POST", "GET"],
  "description": "AI Object Detection API using TensorFlow.js"
}
```

#### ส่งรูปภาพเพื่อตรวจจับวัตถุ (POST)

```bash
curl -X POST http://localhost:3000/api/detect \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "https://example.com/image.jpg"}'
```

**หมายเหตุ:** ในตัวอย่างนี้ใช้การตรวจจับฝั่ง client-side สำหรับ server-side detection ต้องติดตั้ง `@tensorflow/tfjs-node` เพิ่มเติม

## เทคโนโลยีที่ใช้

### Frontend
- **Next.js 15**: React framework พร้อม App Router
- **TypeScript**: ภาษาที่มีระบบ type safety
- **Tailwind CSS**: CSS framework สำหรับจัดการ UI
- **React**: JavaScript library สำหรับสร้าง UI

### AI/ML
- **TensorFlow.js**: ไลบรารีสำหรับรัน machine learning ในเบราว์เซอร์
- **COCO-SSD**: โมเดล pre-trained สำหรับตรวจจับวัตถุ

## วัตถุที่สามารถตรวจจับได้

โมเดล COCO-SSD สามารถตรวจจับวัตถุได้ 90 ประเภท รวมถึง:

### บุคคลและสัตว์
- person (คน)
- dog (สุนัข)
- cat (แมว)
- bird (นก)
- horse (ม้า)
- และอื่นๆ

### ยานพาหนะ
- car (รถยนต์)
- motorcycle (มอเตอร์ไซค์)
- bus (รถบัส)
- truck (รถบรรทุก)
- bicycle (จักรยาน)
- และอื่นๆ

### วัตถุทั่วไป
- chair (เก้าอี้)
- table (โต๊ะ)
- laptop (แล็ปท็อป)
- cell phone (มือถือ)
- book (หนังสือ)
- และอื่นๆ

## โครงสร้างโปรเจค

```
ai-automation-objectdetection/
├── app/
│   ├── api/
│   │   └── detect/
│   │       └── route.ts          # API endpoint สำหรับ object detection
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout component
│   └── page.tsx                   # หน้าหลักพร้อม UI สำหรับตรวจจับวัตถุ
├── components/                    # React components (สามารถเพิ่มเติมได้)
├── public/                        # Static files
│   └── examples/                  # รูปภาพตัวอย่าง (ถ้ามี)
├── .gitignore
├── next.config.js                 # การตั้งค่า Next.js
├── package.json
├── postcss.config.js              # การตั้งค่า PostCSS
├── tailwind.config.js             # การตั้งค่า Tailwind CSS
├── tsconfig.json                  # การตั้งค่า TypeScript
├── README.md                      # เอกสารภาษาอังกฤษ
└── USAGE_TH.md                    # เอกสารนี้ (ภาษาไทย)
```

## การ Build สำหรับ Production

```bash
# Build แอปพลิเคชัน
npm run build

# รัน production server
npm start
```

## การ Deploy

แอปพลิเคชันนี้สามารถ deploy ได้บนแพลตฟอร์มต่างๆ:

- **Vercel** (แนะนำ): การ deploy ง่ายที่สุดสำหรับ Next.js
- **Netlify**: รองรับ Next.js อย่างเต็มรูปแบบ
- **AWS / Google Cloud / Azure**: สำหรับการ deploy ขนาดใหญ่

### Deploy บน Vercel

1. สร้างบัญชีที่ [vercel.com](https://vercel.com)
2. เชื่อมต่อ GitHub repository
3. กด "Deploy"
4. เสร็จสิ้น!

## การพัฒนาต่อยอด

### เพิ่ม Custom Components

สร้างไฟล์ใหม่ใน `components/` เช่น:

```typescript
// components/ImageUploader.tsx
export default function ImageUploader() {
  // Component code here
}
```

### เพิ่ม API Routes

สร้างไฟล์ใหม่ใน `app/api/` เช่น:

```typescript
// app/api/analyze/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ message: 'Hello from API' })
}
```

### ปรับแต่ง UI ด้วย Tailwind CSS

แก้ไขไฟล์ `tailwind.config.js` เพื่อเพิ่มสีหรือ theme ที่กำหนดเอง

## การแก้ไขปัญหา

### โมเดล AI โหลดช้า
- โมเดล COCO-SSD มีขนาดประมาณ 13MB
- ต้องใช้เวลาในการดาวน์โหลดและโหลดในครั้งแรก
- หลังจากนั้นจะถูก cache ในเบราว์เซอร์

### รูปภาพไม่แสดง
- ตรวจสอบ URL รูปภาพว่าถูกต้อง
- ตรวจสอบว่ารูปภาพอนุญาต CORS
- ลองใช้รูปภาพจากโดเมนเดียวกัน

### การตรวจจับไม่แม่นยำ
- โมเดล COCO-SSD เหมาะสำหรับวัตถุทั่วไป
- ความแม่นยำขึ้นอยู่กับคุณภาพรูปภาพ
- วัตถุที่มีขนาดเล็กหรือถูกบดบังอาจตรวจจับยาก

## ลิขสิทธิ์

ISC License

## ติดต่อและสนับสนุน

หากมีคำถามหรือพบปัญหา กรุณาเปิด issue ใน GitHub repository

---

**หมายเหตุ:** แอปพลิเคชันนี้สร้างขึ้นเพื่อการศึกษาและเป็นตัวอย่างการใช้งาน AI object detection ด้วย Next.js และ TensorFlow.js
