// Example component structure
// You can create reusable components here

export interface DetectionResult {
  bbox: [number, number, number, number]
  class: string
  score: number
}

export interface ModelInfo {
  name: string
  version: string
  loaded: boolean
}

// Add more components as needed
