# 📡 API CONTRACT

> **Mục đích**: Định nghĩa "hợp đồng" giữa Frontend và Backend
> **Quy tắc**: Mọi thay đổi phải được cả 2 agents đồng ý

---

## 🌐 BASE CONFIGURATION

```
Development:
- Frontend: http://localhost:5173
- Backend:  http://localhost:3001
- Proxy API: http://127.0.0.1:8045

Production:
- Frontend: https://genimage.app
- Backend:  https://api.genimage.app
```

---

## 📋 ENDPOINTS

### 1. Generate Image

```yaml
Endpoint: POST /api/generate
Description: Generate image from text prompt

Request:
  Headers:
    Content-Type: application/json
  Body:
    prompt: string          # Required - Text prompt
    negativePrompt?: string # Optional - What to avoid
    model?: string          # Optional - Model name (default: gemini-3-pro-image)
    size?: string           # Optional - "1024x1024" | "1280x720" | "720x1280" | "1216x896"

Response:
  Success (200):
    {
      "success": true,
      "data": {
        "image": "https://...",  # Image URL or base64
        "model": "gemini-3-pro-image",
        "size": "1024x1024"
      }
    }

  Error (400):
    {
      "success": false,
      "error": "Prompt is required"
    }

  Error (500):
    {
      "success": false,
      "error": "Failed to generate image"
    }

Example:
  curl -X POST http://localhost:3001/api/generate \
    -H "Content-Type: application/json" \
    -d '{"prompt": "A beautiful sunset", "size": "1024x1024"}'
```

---

### 2. Chat Completion

```yaml
Endpoint: POST /api/chat
Description: Text chat with AI models

Request:
  Headers:
    Content-Type: application/json
  Body:
    messages: Array<{role: string, content: string}>  # Required
    model?: string          # Optional (default: gemini-3-flash)
    temperature?: number    # Optional (default: 0.7)
    max_tokens?: number     # Optional (default: 1000)

Response:
  Success (200):
    {
      "success": true,
      "data": {
        "content": "AI response text...",
        "model": "gemini-3-flash",
        "usage": {
          "prompt_tokens": 10,
          "completion_tokens": 50,
          "total_tokens": 60
        }
      }
    }

Example:
  curl -X POST http://localhost:3001/api/chat \
    -H "Content-Type: application/json" \
    -d '{"messages": [{"role": "user", "content": "Hello"}]}'
```

---

### 3. Enhance Prompt

```yaml
Endpoint: POST /api/enhance
Description: Enhance image generation prompt using AI

Request:
  Body:
    prompt: string  # Required - Original prompt

Response:
  Success (200):
    {
      "success": true,
      "data": {
        "original": "a cat",
        "enhanced": "A fluffy orange tabby cat with bright green eyes..."
      }
    }

Example:
  curl -X POST http://localhost:3001/api/enhance \
    -H "Content-Type: application/json" \
    -d '{"prompt": "a cat"}'
```

---

### 4. Image to Image

```yaml
Endpoint: POST /api/img2img
Description: Transform existing image with prompt

Request:
  Body:
    prompt: string          # Required
    sourceImage: string     # Required - Base64 or URL
    negativePrompt?: string
    model?: string
    size?: string

Response:
  Success (200):
    {
      "success": true,
      "data": {
        "image": "https://...",
        "model": "gemini-3-pro-image",
        "size": "1024x1024"
      }
    }
```

---

### 5. List Models

```yaml
Endpoint: GET /api/models
Description: Get list of available AI models

Response:
  Success (200):
    {
      "success": true,
      "data": {
        "image": [
          "gemini-3-pro-image",
          "gemini-3-pro-image-16-9",
          "gemini-3-pro-image-4-3"
        ],
        "text": [
          "gemini-3-flash",
          "gemini-2.5-flash-lite",
          "gemini-2.5-pro",
          "claude-sonnet-4-5"
        ]
      }
    }
```

---

### 6. Health Check

```yaml
Endpoint: GET /api/health
Description: Check if backend is running

Response:
  Success (200):
    {
      "status": "ok",
      "timestamp": "2026-01-08T10:00:00Z",
      "services": {
        "proxyApi": true
      }
    }
```

---

## 🔄 RESPONSE FORMAT

Tất cả responses tuân theo format:

```typescript
// Success
{
  success: true,
  data: T  // Response data
}

// Error
{
  success: false,
  error: string,      // Error message
  code?: string,      // Error code (optional)
  details?: any       // Additional details (optional)
}
```

---

## 📊 STATUS CODES

| Code | Meaning | When to use |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/invalid auth |
| 403 | Forbidden | Not allowed |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Error | Server error |

---

## 🔒 RATE LIMITING

```
Default limits:
- /api/generate: 10 requests/minute
- /api/chat: 30 requests/minute
- /api/enhance: 20 requests/minute
- /api/models: 60 requests/minute
- /api/health: No limit
```

---

## 📝 CHANGE LOG

| Date | Change | By |
|------|--------|-----|
| 2026-01-08 | Initial contract created | Frontend Specialist |

---

## ⚠️ PENDING CHANGES

_Không có thay đổi đang chờ_

---

**Last Updated**: 2026-01-08
**Version**: 1.0.0
