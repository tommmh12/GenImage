# Hướng dẫn Setup Backend cho AI Image Generation

## Tổng quan

Ứng dụng này cần một backend AI để thực sự generate ảnh. Bạn có 3 options:

1. **Stable Diffusion WebUI (Automatic1111)** - Chạy local, miễn phí, mạnh mẽ
2. **ComfyUI** - Chạy local, workflow-based, linh hoạt
3. **Cloud APIs** - Dễ setup, trả phí theo usage

## Option 1: Stable Diffusion WebUI (Khuyến nghị)

### Ưu điểm
- ✅ Hoàn toàn miễn phí
- ✅ Chạy local, không cần internet
- ✅ Hỗ trợ đầy đủ tính năng
- ✅ Community lớn, nhiều models

### Yêu cầu hệ thống
- GPU: NVIDIA với ít nhất 4GB VRAM (khuyến nghị 8GB+)
- RAM: 8GB+ (khuyến nghị 16GB+)
- Disk: 20GB+ free space
- OS: Windows, Linux, hoặc macOS

### Cài đặt

#### Windows

1. **Cài đặt Python 3.10.6**
   - Download từ [python.org](https://www.python.org/downloads/release/python-3106/)
   - Tick "Add Python to PATH" khi cài đặt

2. **Cài đặt Git**
   - Download từ [git-scm.com](https://git-scm.com/download/win)

3. **Clone Stable Diffusion WebUI**
   ```bash
   git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
   cd stable-diffusion-webui
   ```

4. **Download Model**
   - Tạo folder `models/Stable-diffusion`
   - Download model từ [Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0)
   - Hoặc dùng model khác từ [Civitai](https://civitai.com/)
   - Đặt file `.safetensors` vào folder `models/Stable-diffusion`

5. **Chạy WebUI với API**
   ```bash
   # Tạo file webui-user.bat với nội dung:
   @echo off
   set COMMANDLINE_ARGS=--api --cors-allow-origins=http://localhost:5173
   call webui.bat
   ```
   
   Hoặc chạy trực tiếp:
   ```bash
   ./webui.bat --api --cors-allow-origins=http://localhost:5173
   ```

6. **Kiểm tra**
   - Mở browser: `http://localhost:7860`
   - API docs: `http://localhost:7860/docs`

#### Linux/macOS

```bash
# Clone repository
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
cd stable-diffusion-webui

# Download model (ví dụ)
cd models/Stable-diffusion
wget https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/resolve/main/sd_xl_base_1.0.safetensors
cd ../..

# Chạy với API
./webui.sh --api --cors-allow-origins=http://localhost:5173
```

### Cấu hình cho ứng dụng

Tạo file `.env` trong root của project:

```env
VITE_API_URL=http://localhost:7860
```

### Troubleshooting

**Lỗi: Out of memory**
- Giảm resolution: 512x512 thay vì 1024x1024
- Thêm `--medvram` hoặc `--lowvram` vào COMMANDLINE_ARGS
- Đóng các ứng dụng khác đang dùng GPU

**Lỗi: CUDA not available**
- Cài đặt CUDA Toolkit từ [NVIDIA](https://developer.nvidia.com/cuda-downloads)
- Cài đặt PyTorch với CUDA support

**Lỗi: CORS**
- Đảm bảo đã thêm `--cors-allow-origins=http://localhost:5173`
- Nếu dùng port khác, thay đổi URL tương ứng

## Option 2: ComfyUI

### Ưu điểm
- ✅ Workflow-based, linh hoạt
- ✅ Performance tốt hơn
- ✅ Hỗ trợ nhiều tính năng nâng cao

### Cài đặt

```bash
# Clone repository
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI

# Cài đặt dependencies
pip install -r requirements.txt

# Download models
cd models/checkpoints
# Download model của bạn vào đây

# Chạy server
cd ../..
python main.py --listen --port 8188
```

### Cấu hình

```env
VITE_API_URL=http://localhost:8188
```

**Lưu ý**: Bạn cần cập nhật `src/services/api.ts` để tương thích với ComfyUI API format.

## Option 3: Cloud APIs

### Replicate

1. **Đăng ký tài khoản**
   - Truy cập [replicate.com](https://replicate.com/)
   - Tạo API key

2. **Cấu hình**
   ```env
   VITE_REPLICATE_API_KEY=your_key_here
   ```

3. **Cập nhật code**
   Sửa `src/services/api.ts`:
   ```typescript
   async generateImage(request: GenerateImageRequest) {
     const response = await fetch('https://api.replicate.com/v1/predictions', {
       method: 'POST',
       headers: {
         'Authorization': `Token ${import.meta.env.VITE_REPLICATE_API_KEY}`,
         'Content-Type': 'application/json',
       },
       body: JSON.stringify({
         version: 'stability-ai/sdxl',
         input: {
           prompt: request.prompt,
           width: request.width,
           height: request.height,
         }
       })
     })
     // ... handle response
   }
   ```

### Stability AI

1. **Đăng ký**
   - [platform.stability.ai](https://platform.stability.ai/)
   - Lấy API key

2. **Cấu hình**
   ```env
   VITE_STABILITY_API_KEY=your_key_here
   ```

3. **Pricing**
   - ~$0.002 per image (512x512)
   - ~$0.008 per image (1024x1024)

### OpenAI DALL-E 3

1. **Setup**
   ```env
   VITE_OPENAI_API_KEY=your_key_here
   ```

2. **Pricing**
   - Standard: $0.040 per image (1024x1024)
   - HD: $0.080 per image (1024x1024)

## Kiểm tra kết nối

Sau khi setup backend, test kết nối:

```typescript
// Trong browser console
const response = await fetch('http://localhost:7860/sdapi/v1/sd-models')
console.log(await response.json())
```

Hoặc dùng code trong ứng dụng:

```typescript
import { apiService } from '@/services/api'

const isHealthy = await apiService.checkHealth()
console.log('Backend status:', isHealthy ? 'OK' : 'Error')
```

## Kích hoạt API thực trong code

Mở file `src/engine/WorkflowEngine.ts` và uncomment các dòng API calls:

```typescript
// Tìm và uncomment:
private async executeGenerateImage(...) {
  // Uncomment phần này:
  const { apiService } = await import('@/services/api')
  const result = await apiService.generateImage({...})
  
  // Comment phần mock:
  // await this.delay(2000)
  // return { success: true, outputs: { image: 'mock' } }
}
```

## Performance Tips

### Tối ưu cho GPU yếu
```bash
# Thêm vào COMMANDLINE_ARGS
--medvram          # Dùng cho GPU 4-6GB
--lowvram          # Dùng cho GPU <4GB
--xformers         # Tăng tốc độ
--no-half-vae      # Fix lỗi black images
```

### Tăng tốc độ generation
- Giảm steps: 20-25 thay vì 30-50
- Dùng sampler nhanh: DPM++ 2M Karras, Euler a
- Giảm resolution: 512x512 hoặc 768x768
- Enable xformers

### Tiết kiệm VRAM
- Dùng `--medvram` hoặc `--lowvram`
- Giảm batch size
- Đóng các ứng dụng khác
- Dùng models nhỏ hơn (SD 1.5 thay vì SDXL)

## Recommended Models

### Cho beginners
- **Stable Diffusion XL Base 1.0** - Versatile, good quality
- **Realistic Vision** - Photorealistic images
- **DreamShaper** - Artistic, vibrant colors

### Cho advanced users
- **Juggernaut XL** - High quality, versatile
- **RealVisXL** - Ultra realistic
- **Anime models**: AnythingV5, CounterfeitV3

Download từ:
- [Hugging Face](https://huggingface.co/models?pipeline_tag=text-to-image)
- [Civitai](https://civitai.com/)

## Troubleshooting Common Issues

### "Connection refused"
- Kiểm tra backend đang chạy
- Kiểm tra port đúng (7860 hoặc 8188)
- Kiểm tra firewall

### "CORS error"
- Thêm `--cors-allow-origins=http://localhost:5173`
- Nếu dùng port khác, update URL

### "Model not found"
- Kiểm tra model đã download
- Đặt đúng folder `models/Stable-diffusion`
- Restart WebUI

### "Out of memory"
- Giảm resolution
- Thêm `--medvram` hoặc `--lowvram`
- Đóng các app khác
- Upgrade RAM/GPU

## Tài nguyên thêm

- [Stable Diffusion WebUI Wiki](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki)
- [ComfyUI Examples](https://github.com/comfyanonymous/ComfyUI_examples)
- [r/StableDiffusion](https://www.reddit.com/r/StableDiffusion/)
- [Civitai Community](https://civitai.com/)

---

Nếu gặp vấn đề, hãy tạo issue trên GitHub hoặc tham gia Discord community!
