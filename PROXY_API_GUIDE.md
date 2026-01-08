# Proxy API Integration Guide

## 🚀 Overview

Dự án đã được tích hợp với **Proxy API** hỗ trợ nhiều AI models:
- **Gemini 3 Pro** - Image generation (Recommended)
- **Gemini 2.5/3 Flash** - Fast text processing
- **Claude Sonnet/Opus** - Advanced reasoning
- **Stable Diffusion** - Traditional image generation

## 🔧 Setup

### 1. Cấu hình Environment Variables

Tạo file `.env` trong root directory:

```env
VITE_PROXY_API_URL=http://127.0.0.1:8045/v1
VITE_PROXY_API_KEY=sk-3dc4dfe17015438293c5471f6fb61eac
```

### 2. Khởi động Proxy Server

Đảm bảo proxy server đang chạy tại `http://127.0.0.1:8045`

### 3. Chạy ứng dụng

```bash
npm run dev
```

## 🎨 Supported Models

### Image Generation Models

#### Gemini 3 Pro Image (Recommended)
```typescript
model: 'gemini-3-pro-image'
sizes: ['1024x1024', '1280x720', '720x1280', '1216x896']
```

**Ưu điểm**:
- Chất lượng cao
- Hiểu ngữ cảnh tốt
- Hỗ trợ nhiều aspect ratios

**Sử dụng**:
```typescript
const result = await proxyApiService.generateImage({
    prompt: 'A beautiful sunset over mountains',
    model: 'gemini-3-pro-image',
    size: '1024x1024'
})
```

#### Gemini 3 Pro Image (Aspect Ratio Variants)
```typescript
// 16:9 Landscape
model: 'gemini-3-pro-image-16-9'

// 4:3 Standard
model: 'gemini-3-pro-image-4-3'
```

### Text/Chat Models

#### Gemini 3 Flash (Fast)
```typescript
model: 'gemini-3-flash'
```
- Nhanh nhất
- Tốt cho prompt enhancement
- Cost-effective

#### Gemini 2.5 Pro (Balanced)
```typescript
model: 'gemini-2.5-pro'
```
- Cân bằng speed/quality
- Tốt cho complex tasks

#### Claude Sonnet 4.5 (Advanced)
```typescript
model: 'claude-sonnet-4-5'
```
- Reasoning tốt nhất
- Hiểu context sâu
- Tốt cho creative tasks

## 🎯 Features

### 1. Image Generation

**Basic Usage**:
```typescript
import { proxyApiService } from '@/services/proxyApi'

const result = await proxyApiService.generateImage({
    prompt: 'A futuristic city at night, cyberpunk style',
    negativePrompt: 'blurry, low quality',
    model: 'gemini-3-pro-image',
    size: '1280x720'
})

console.log(result.image) // Image URL or base64
```

**In Workflow**:
1. Kéo **Text Input** node
2. Kéo **Generate Image** node
3. Chọn model: "Gemini 3 Pro"
4. Chọn size: "1280x720 (16:9)"
5. Kết nối và chạy

### 2. Image to Image

```typescript
const result = await proxyApiService.img2img({
    prompt: 'Transform into anime style',
    sourceImage: 'data:image/png;base64,...',
    model: 'gemini-3-pro-image',
    size: '1024x1024'
})
```

**In Workflow**:
```
[Image Upload] ──┐
                 ├→ [Img2Img] → [Output]
[Text Input] ────┘
```

### 3. Prompt Enhancement (NEW!)

Tự động cải thiện prompts bằng AI:

```typescript
const enhanced = await proxyApiService.enhancePrompt(
    'a cat'
)
// Result: "A majestic cat with piercing green eyes, sitting gracefully on a velvet cushion, soft natural lighting, highly detailed fur texture, professional photography"
```

**In Workflow**:
```
[Text Input] → [Prompt Enhancer] → [Generate Image] → [Output]
```

**Cách dùng**:
1. Kéo **Text Input** node
2. Kéo **Prompt Enhancer** node (NEW!)
3. Kéo **Generate Image** node
4. Kết nối: Text Input → Prompt Enhancer → Generate Image
5. Nhập prompt đơn giản: "a cat"
6. Click "Chạy"
7. Prompt Enhancer sẽ tự động làm phong phú prompt

### 4. Prompt Variations

Generate nhiều variations của prompt:

```typescript
const variations = await proxyApiService.generatePromptVariations(
    'a beautiful landscape',
    3
)
// Results:
// - "A serene mountain landscape at golden hour..."
// - "A lush forest landscape with misty morning light..."
// - "A coastal landscape with dramatic cliffs..."
```

### 5. Image Analysis

Phân tích ảnh và tạo description:

```typescript
const description = await proxyApiService.analyzeImage(imageUrl)
// Result: "A portrait of a young woman with long brown hair..."
```

## 🔄 Workflow Examples

### Example 1: Basic Generation
```
[Text Input] → [Generate Image] → [Output]
```

### Example 2: Enhanced Generation
```
[Text Input] → [Prompt Enhancer] → [Generate Image] → [Output]
```

### Example 3: Style Transfer
```
[Image Upload] ──┐
                 ├→ [Img2Img] → [Output]
[Text Input] ────┘
```

### Example 4: Multi-Style Generation
```
[Text Input] → [Prompt Enhancer] ──┐
                                    ├→ [Generate 1] ──┐
                                    │                  ├→ [Merge] → [Output]
                                    └→ [Generate 2] ──┘
```

## ⚙️ Configuration

### Size Options

| Size | Aspect Ratio | Use Case |
|------|--------------|----------|
| 1024x1024 | 1:1 | Square, Profile pics, Icons |
| 1280x720 | 16:9 | Landscape, Wallpapers |
| 720x1280 | 9:16 | Portrait, Mobile screens |
| 1216x896 | 4:3 | Standard, Presentations |

### Model Selection Guide

**For Speed**: `gemini-3-flash`
**For Quality**: `gemini-3-pro-image`
**For Landscape**: `gemini-3-pro-image-16-9`
**For Portrait**: Use size `720x1280`

## 🐛 Troubleshooting

### Error: "Connection refused"
```bash
# Check if proxy server is running
curl http://127.0.0.1:8045/v1/models
```

### Error: "Invalid API key"
```bash
# Verify API key in .env
cat .env | grep VITE_PROXY_API_KEY
```

### Error: "Model not found"
```typescript
// Check available models
const models = await proxyApiService.getModels()
console.log(models)
```

### Slow generation
- Sử dụng `gemini-3-flash` thay vì `gemini-2.5-pro`
- Giảm size xuống `1024x1024`
- Check network connection

## 📊 Performance Tips

### 1. Use Appropriate Models
```typescript
// Fast tasks (prompt enhancement)
model: 'gemini-3-flash'

// Quality tasks (final generation)
model: 'gemini-3-pro-image'
```

### 2. Optimize Prompts
```typescript
// ❌ BAD: Too vague
prompt: 'a cat'

// ✅ GOOD: Specific
prompt: 'A fluffy orange tabby cat sitting on a windowsill, natural lighting, detailed fur'

// ✅ BETTER: Use Prompt Enhancer
// Let AI enhance it automatically
```

### 3. Batch Processing
```typescript
// Process multiple prompts in parallel
const promises = prompts.map(prompt =>
    proxyApiService.generateImage({ prompt, model: 'gemini-3-pro-image' })
)
const results = await Promise.all(promises)
```

## 🔐 Security

### API Key Protection
- ✅ Store in `.env` file
- ✅ Add `.env` to `.gitignore`
- ❌ Never commit API keys to git
- ❌ Never expose in client-side code

### Rate Limiting
```typescript
// Implement client-side rate limiting
const rateLimiter = {
    requests: 0,
    maxRequests: 10,
    interval: 60000, // 1 minute

    async checkLimit() {
        if (this.requests >= this.maxRequests) {
            throw new Error('Rate limit exceeded')
        }
        this.requests++
        setTimeout(() => this.requests--, this.interval)
    }
}
```

## 📈 Cost Optimization

### 1. Use Flash Models for Non-Critical Tasks
```typescript
// Prompt enhancement (not critical)
model: 'gemini-3-flash' // Cheaper

// Final generation (critical)
model: 'gemini-3-pro-image' // Better quality
```

### 2. Cache Results
```typescript
const cache = new Map()

async function generateWithCache(prompt: string) {
    if (cache.has(prompt)) {
        return cache.get(prompt)
    }

    const result = await proxyApiService.generateImage({ prompt })
    cache.set(prompt, result)
    return result
}
```

### 3. Optimize Image Sizes
```typescript
// Development/Preview
size: '1024x1024' // Faster, cheaper

// Production/Final
size: '1280x720' // Higher quality
```

## 🎓 Best Practices

### 1. Error Handling
```typescript
try {
    const result = await proxyApiService.generateImage({ prompt })
    // Handle success
} catch (error) {
    console.error('Generation failed:', error)
    // Fallback to mock data or show error
}
```

### 2. Loading States
```tsx
const [isGenerating, setIsGenerating] = useState(false)

const handleGenerate = async () => {
    setIsGenerating(true)
    try {
        await proxyApiService.generateImage({ prompt })
    } finally {
        setIsGenerating(false)
    }
}
```

### 3. Progressive Enhancement
```typescript
// Try Proxy API first
try {
    return await proxyApiService.generateImage({ prompt })
} catch (error) {
    // Fallback to Stable Diffusion
    return await stableDiffusionService.generateImage({ prompt })
}
```

## 🔄 Migration from Stable Diffusion

### Before (Stable Diffusion)
```typescript
const result = await apiService.generateImage({
    prompt: 'a cat',
    model: 'stable-diffusion-xl',
    width: 1024,
    height: 1024,
    steps: 30,
    cfgScale: 7
})
```

### After (Proxy API)
```typescript
const result = await proxyApiService.generateImage({
    prompt: 'a cat',
    model: 'gemini-3-pro-image',
    size: '1024x1024'
})
```

**Benefits**:
- ✅ Simpler API
- ✅ Faster generation
- ✅ Better quality
- ✅ Multiple models
- ✅ Built-in prompt enhancement

## 📞 Support

### Check API Status
```bash
curl http://127.0.0.1:8045/v1/models \
  -H "Authorization: Bearer sk-3dc4dfe17015438293c5471f6fb61eac"
```

### Test Generation
```bash
curl http://127.0.0.1:8045/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-3dc4dfe17015438293c5471f6fb61eac" \
  -d '{
    "model": "gemini-3-pro-image",
    "messages": [{"role": "user", "content": "A cat"}],
    "extra_body": {"size": "1024x1024"}
  }'
```

---

**Last Updated**: 2026-01-08
**API Version**: v1
**Status**: ✅ Production Ready
