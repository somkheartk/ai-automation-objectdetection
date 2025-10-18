import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { imageUrl } = await request.json()

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      )
    }

    // This is a client-side detection demo
    // For server-side detection, you would need to:
    // 1. Install @tensorflow/tfjs-node
    // 2. Fetch the image from URL
    // 3. Convert it to a tensor
    // 4. Run detection
    // 5. Return results
    
    return NextResponse.json({
      message: 'API endpoint for object detection',
      note: 'For this demo, we use client-side detection. Server-side detection requires additional setup for image processing.',
      model: 'COCO-SSD',
      status: 'ready'
    })
  } catch (error) {
    console.error('Detection error:', error)
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'Object Detection API is running',
    model: 'COCO-SSD',
    version: '1.0.0',
    endpoint: '/api/detect',
    methods: ['POST', 'GET'],
    description: 'AI Object Detection API using TensorFlow.js',
    note: 'This demo uses client-side detection. For server-side detection, install @tensorflow/tfjs-node.'
  })
}
