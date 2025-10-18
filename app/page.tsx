'use client'

import { useState, useRef, useEffect } from 'react'
import * as cocoSsd from '@tensorflow-models/coco-ssd'
import '@tensorflow/tfjs'

interface Prediction {
  bbox: [number, number, number, number]
  class: string
  score: number
}

export default function Home() {
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null)
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [imageUrl, setImageUrl] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [modelLoading, setModelLoading] = useState(true)
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Load the COCO-SSD model
    const loadModel = async () => {
      try {
        const loadedModel = await cocoSsd.load()
        setModel(loadedModel)
        setModelLoading(false)
      } catch (error) {
        console.error('Error loading model:', error)
        setModelLoading(false)
      }
    }
    loadModel()
  }, [])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImageUrl(event.target?.result as string)
        setPredictions([])
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUrlInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUrl(e.target.value)
    setPredictions([])
  }

  const detectObjects = async () => {
    if (!model || !imageRef.current) return

    setLoading(true)
    try {
      const predictions = await model.detect(imageRef.current)
      setPredictions(predictions as Prediction[])
      drawBoundingBoxes(predictions as Prediction[])
    } catch (error) {
      console.error('Error detecting objects:', error)
    }
    setLoading(false)
  }

  const drawBoundingBoxes = (predictions: Prediction[]) => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = image.width
    canvas.height = image.height

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0)

    predictions.forEach((prediction) => {
      const [x, y, width, height] = prediction.bbox
      
      // Draw bounding box
      ctx.strokeStyle = '#00FF00'
      ctx.lineWidth = 3
      ctx.strokeRect(x, y, width, height)

      // Draw label background
      ctx.fillStyle = '#00FF00'
      const text = `${prediction.class} ${Math.round(prediction.score * 100)}%`
      ctx.font = '18px Arial'
      const textWidth = ctx.measureText(text).width
      ctx.fillRect(x, y - 25, textWidth + 10, 25)

      // Draw label text
      ctx.fillStyle = '#000000'
      ctx.fillText(text, x + 5, y - 7)
    })
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-white">
          AI Object Detection
        </h1>
        <p className="text-center text-gray-300 mb-8">
          Next.js + TensorFlow.js COCO-SSD Model
        </p>

        {modelLoading && (
          <div className="bg-blue-500 text-white p-4 rounded-lg mb-6 text-center">
            Loading AI Model... Please wait
          </div>
        )}

        <div className="bg-gray-700 p-6 rounded-lg shadow-lg mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-white">Upload Image</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Upload from computer
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full p-2 border border-gray-500 rounded bg-gray-600 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Or enter image URL
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={handleUrlInput}
              placeholder="https://example.com/image.jpg"
              className="w-full p-2 border border-gray-500 rounded bg-gray-600 text-white placeholder-gray-400"
            />
          </div>

          <button
            onClick={detectObjects}
            disabled={!model || !imageUrl || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded transition-colors"
          >
            {loading ? 'Detecting...' : 'Detect Objects'}
          </button>
        </div>

        {imageUrl && (
          <div className="bg-gray-700 p-6 rounded-lg shadow-lg mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-white">Results</h2>
            
            <div className="relative inline-block">
              <img
                ref={imageRef}
                src={imageUrl}
                alt="Upload"
                className="max-w-full h-auto hidden"
                crossOrigin="anonymous"
                onLoad={() => {
                  if (predictions.length > 0) {
                    drawBoundingBoxes(predictions)
                  }
                }}
              />
              <canvas
                ref={canvasRef}
                className="max-w-full h-auto border border-gray-500 rounded"
              />
            </div>

            {predictions.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3 text-white">
                  Detected Objects ({predictions.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {predictions.map((prediction, index) => (
                    <div
                      key={index}
                      className="bg-gray-600 p-4 rounded-lg border border-green-500"
                    >
                      <p className="font-semibold text-green-400">
                        {prediction.class}
                      </p>
                      <p className="text-sm text-gray-300">
                        Confidence: {Math.round(prediction.score * 100)}%
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Position: [{prediction.bbox.map(n => Math.round(n)).join(', ')}]
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-white">About</h2>
          <p className="text-gray-300 mb-4">
            This application demonstrates AI-powered object detection using:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Next.js 15 with App Router</li>
            <li>TensorFlow.js for running ML models in the browser</li>
            <li>COCO-SSD pre-trained model for object detection</li>
            <li>TypeScript for type safety</li>
            <li>Tailwind CSS for styling</li>
          </ul>
          <p className="text-gray-300 mt-4">
            The model can detect 90 different object classes including people, animals, vehicles, and common objects.
          </p>
        </div>
      </div>
    </main>
  )
}
