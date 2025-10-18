# API Examples

## API Endpoint Documentation

### Base URL
```
http://localhost:3000/api/detect
```

### GET Request - Check API Status

**Request:**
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
  "description": "AI Object Detection API using TensorFlow.js",
  "note": "This demo uses client-side detection. For server-side detection, install @tensorflow/tfjs-node."
}
```

### POST Request - Detect Objects

**Request:**
```bash
curl -X POST http://localhost:3000/api/detect \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://example.com/image.jpg"
  }'
```

**Response:**
```json
{
  "message": "API endpoint for object detection",
  "note": "For this demo, we use client-side detection. Server-side detection requires additional setup for image processing.",
  "model": "COCO-SSD",
  "status": "ready"
}
```

## JavaScript/TypeScript Integration

### Using Fetch API

```javascript
// Check API status
async function checkApiStatus() {
  const response = await fetch('/api/detect');
  const data = await response.json();
  console.log(data);
}

// Send image for detection
async function detectObjects(imageUrl) {
  const response = await fetch('/api/detect', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ imageUrl }),
  });
  const data = await response.json();
  return data;
}
```

### Using Axios

```javascript
import axios from 'axios';

// Check API status
const checkStatus = async () => {
  const { data } = await axios.get('/api/detect');
  console.log(data);
};

// Detect objects
const detectObjects = async (imageUrl) => {
  const { data } = await axios.post('/api/detect', { imageUrl });
  return data;
};
```

### React Component Example

```jsx
import { useState } from 'react';

function ObjectDetector() {
  const [imageUrl, setImageUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDetect = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Detection failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="Enter image URL"
      />
      <button onClick={handleDetect} disabled={loading}>
        {loading ? 'Detecting...' : 'Detect Objects'}
      </button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
```

## Python Integration

### Using requests library

```python
import requests
import json

# Check API status
def check_api_status():
    response = requests.get('http://localhost:3000/api/detect')
    return response.json()

# Detect objects
def detect_objects(image_url):
    url = 'http://localhost:3000/api/detect'
    payload = {'imageUrl': image_url}
    headers = {'Content-Type': 'application/json'}
    
    response = requests.post(url, json=payload, headers=headers)
    return response.json()

# Example usage
if __name__ == '__main__':
    # Check status
    status = check_api_status()
    print('API Status:', json.dumps(status, indent=2))
    
    # Detect objects
    result = detect_objects('https://example.com/image.jpg')
    print('Detection Result:', json.dumps(result, indent=2))
```

## Mobile/React Native

```javascript
import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';

const ObjectDetector = () => {
  const [imageUrl, setImageUrl] = useState('');
  const [result, setResult] = useState(null);

  const detectObjects = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/detect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageUrl }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <View>
      <TextInput
        value={imageUrl}
        onChangeText={setImageUrl}
        placeholder="Enter image URL"
      />
      <Button title="Detect Objects" onPress={detectObjects} />
      {result && <Text>{JSON.stringify(result)}</Text>}
    </View>
  );
};

export default ObjectDetector;
```

## Error Handling

### Common Error Codes

| Status Code | Description | Example Response |
|-------------|-------------|------------------|
| 200 | Success | `{"status": "ready"}` |
| 400 | Bad Request - Missing image URL | `{"error": "Image URL is required"}` |
| 500 | Internal Server Error | `{"error": "Failed to process image"}` |

### Error Handling Example

```javascript
async function detectObjectsWithErrorHandling(imageUrl) {
  try {
    const response = await fetch('/api/detect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageUrl }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Detection failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error detecting objects:', error.message);
    throw error;
  }
}
```

## Rate Limiting

For production use, consider implementing rate limiting:

```javascript
// Example with rate limiting
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

// Apply to API routes
app.use('/api/detect', limiter);
```

## WebSocket Example (Real-time Detection)

For real-time object detection streaming:

```javascript
// Server-side (example)
import { Server } from 'socket.io';

const io = new Server(server);

io.on('connection', (socket) => {
  socket.on('detect', async (imageData) => {
    // Process image and detect objects
    const results = await detectObjects(imageData);
    socket.emit('results', results);
  });
});

// Client-side
import io from 'socket.io-client';

const socket = io('http://localhost:3000');

socket.on('connect', () => {
  // Send image for detection
  socket.emit('detect', imageData);
});

socket.on('results', (results) => {
  console.log('Detection results:', results);
});
```

## Notes

- The current API is designed for client-side detection
- For production server-side detection, install `@tensorflow/tfjs-node`
- Consider implementing authentication for production use
- Add CORS configuration for cross-origin requests
- Implement proper image validation and size limits
