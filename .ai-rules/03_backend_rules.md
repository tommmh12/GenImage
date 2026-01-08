# ⚙️ BACKEND SPECIALIST RULES

> **Role**: Phụ trách toàn bộ Node.js/Express Backend
> **Scope**: Folder `backend/` và các file backend-related

---

## 📁 PHẠM VI QUẢN LÝ

```
backend/                 ✅ Quản lý toàn bộ
├── src/
│   ├── routes/         ✅ API routes
│   ├── controllers/    ✅ Business logic
│   ├── services/       ✅ External services
│   ├── middleware/     ✅ Auth, CORS, etc.
│   ├── utils/          ✅ Helpers
│   └── index.ts        ✅ Entry point
├── tests/              ✅ Backend tests
├── package.json        ✅
├── tsconfig.json       ✅
└── .env                ✅ (gitignored)
```

---

## 🛠️ TECH STACK

- **Node.js 20+** - Runtime
- **Express 4.x** - Web Framework
- **TypeScript 5.x** - Type Safety
- **CORS** - Cross-Origin Resource Sharing
- **Helmet** - Security Headers
- **express-rate-limit** - Rate Limiting
- **dotenv** - Environment Variables

---

## 📜 CODING RULES

### 1. Project Structure
```
backend/
├── src/
│   ├── index.ts              # Entry point
│   ├── app.ts                # Express app setup
│   ├── routes/
│   │   ├── index.ts          # Route aggregator
│   │   ├── api.routes.ts     # /api/* routes
│   │   └── health.routes.ts  # Health check
│   ├── controllers/
│   │   ├── image.controller.ts
│   │   └── chat.controller.ts
│   ├── services/
│   │   ├── proxyApi.service.ts
│   │   └── cache.service.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── rateLimit.middleware.ts
│   └── utils/
│       ├── logger.ts
│       └── validators.ts
├── tests/
├── package.json
├── tsconfig.json
└── .env.example
```

### 2. Route Pattern
```typescript
// routes/api.routes.ts
import { Router } from 'express'
import { generateImage, chat } from '../controllers/image.controller'
import { rateLimiter } from '../middleware/rateLimit.middleware'

const router = Router()

router.post('/generate', rateLimiter, generateImage)
router.post('/chat', rateLimiter, chat)

export default router
```

### 3. Controller Pattern
```typescript
// controllers/image.controller.ts
import { Request, Response, NextFunction } from 'express'
import { proxyApiService } from '../services/proxyApi.service'

export async function generateImage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { prompt, model, size } = req.body

    // Validate
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' })
    }

    // Call service
    const result = await proxyApiService.generateImage({ prompt, model, size })

    // Response
    res.json(result)
  } catch (error) {
    next(error)
  }
}
```

### 4. Error Handling
```typescript
// middleware/error.middleware.ts
import { Request, Response, NextFunction } from 'express'

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error:', err.message)

  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
}
```

### 5. Environment Variables
```env
# .env.example
PORT=3001
NODE_ENV=development

# Proxy API
PROXY_API_URL=http://127.0.0.1:8045/v1
PROXY_API_KEY=your-api-key-here

# CORS
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100
```

---

## 🔒 SECURITY RULES

1. **KHÔNG BAO GIỜ** commit API keys vào git
2. **LUÔN** validate input từ client
3. **LUÔN** sử dụng rate limiting
4. **LUÔN** sanitize data trước khi trả về
5. **LUÔN** sử dụng HTTPS trong production

---

## 🎯 CURRENT TASKS (from IMPROVEMENT_PLAN.md)

### Phase 1 - Critical
- [ ] Setup Express server
- [ ] Create proxy endpoints
- [ ] Move API keys to backend
- [ ] Add rate limiting
- [ ] Add CORS configuration

### Phase 2 - Enhancement
- [ ] Add caching layer
- [ ] Add request logging
- [ ] Add health check endpoint

---

## 📡 API ENDPOINTS TO CREATE

Xem chi tiết trong `04_api_contract.md`

```
POST /api/generate     - Generate image
POST /api/chat         - Chat completion
POST /api/enhance      - Enhance prompt
GET  /api/models       - List available models
GET  /api/health       - Health check
```

---

## ⚠️ QUAN TRỌNG

1. **Trước khi tạo endpoint mới**: Cập nhật `04_api_contract.md`
2. **Sau khi tạo endpoint**: Thông báo Frontend để update service
3. **Sau khi hoàn thành task**: Ghi vào `05_sync_log.md`

---

## 📝 CHECKLIST TRƯỚC KHI COMMIT

- [ ] TypeScript không có errors
- [ ] API hoạt động đúng (test với Postman/curl)
- [ ] Đã validate input
- [ ] Đã handle errors
- [ ] Không có sensitive data trong code
- [ ] Đã cập nhật API contract nếu có thay đổi
- [ ] Đã cập nhật sync_log

---

**Last Updated**: 2026-01-08
