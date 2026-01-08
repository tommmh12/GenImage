# AI Image Generation Workflow Editor

Ứng dụng web node-based workflow để tạo ảnh AI, tương tự như ComfyUI, Weave AI, và Freepik AI.

## ✨ Tính năng

### 🎨 Node-Based Workflow
- **Drag & Drop**: Kéo thả nodes từ thư viện vào canvas
- **Visual Programming**: Kết nối các nodes để tạo workflow phức tạp
- **Real-time Preview**: Xem kết quả ngay lập tức khi workflow chạy
- **Auto-execution**: Tự động tính toán thứ tự thực thi nodes

### 🔧 Các loại Nodes

#### Input Nodes
- **Text Input**: Nhập prompt text
- **Image Upload**: Upload ảnh từ máy tính

#### Generation Nodes
- **Generate Image (txt2img)**: Tạo ảnh từ prompt
- **Image to Image**: Biến đổi ảnh với prompt
- **ControlNet**: Điều khiển generation với pose/depth/edge

#### Transform Nodes
- **Upscale**: Tăng độ phân giải ảnh
- **Inpaint**: Chỉnh sửa vùng cụ thể của ảnh
- **Merge/Blend**: Kết hợp nhiều ảnh

#### Output Nodes
- **Output**: Hiển thị và lưu kết quả

### 🚀 Workflow Engine
- **Topological Sort**: Tự động sắp xếp thứ tự thực thi
- **Data Flow**: Truyền dữ liệu giữa các nodes
- **Error Handling**: Xử lý lỗi và hiển thị status
- **Progress Tracking**: Theo dõi tiến trình real-time

### 💾 Quản lý Workflows
- **Save/Load**: Lưu và load workflows
- **Import/Export**: Chia sẻ workflows qua JSON
- **Gallery**: Xem lại các ảnh đã tạo
- **Templates**: Workflows mẫu sẵn có

## 🛠️ Cài đặt

### Prerequisites
- Node.js 18+
- npm hoặc yarn

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd genimage

# Install dependencies
npm install

# Start development server
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## 🔌 Backend Setup

### Option 1: Stable Diffusion WebUI (Automatic1111)

1. Cài đặt [Stable Diffusion WebUI](https://github.com/AUTOMATIC1111/stable-diffusion-webui)

2. Chạy với API enabled:
```bash
./webui.sh --api --cors-allow-origins=http://localhost:5173
```

3. API sẽ chạy tại `http://localhost:7860`

### Option 2: ComfyUI Backend

1. Cài đặt [ComfyUI](https://github.com/comfyanonymous/ComfyUI)

2. Chạy server:
```bash
python main.py --listen --port 8188
```

3. Cập nhật `VITE_API_URL` trong `.env`:
```env
VITE_API_URL=http://localhost:8188
```

### Option 3: Cloud APIs

Sử dụng các API cloud như:
- Replicate
- Stability AI
- OpenAI DALL-E

Cập nhật `src/services/api.ts` để tích hợp API keys.

## 📖 Cách sử dụng

### 1. Tạo Workflow đơn giản

1. Kéo **Text Input** node vào canvas
2. Nhập prompt: "A beautiful sunset over mountains"
3. Kéo **Generate Image** node vào canvas
4. Kết nối output "text" của Text Input với input "prompt" của Generate Image
5. Kéo **Output** node và kết nối với Generate Image
6. Click nút **"Chạy"** trên toolbar

### 2. Workflow nâng cao: Image to Image

```
[Text Input] ──prompt──┐
                        ├──> [Img2Img] ──> [Output]
[Image Upload] ─image──┘
```

### 3. Workflow phức tạp: Merge nhiều ảnh

```
[Text 1] ──> [Generate 1] ──┐
                             ├──> [Merge] ──> [Upscale] ──> [Output]
[Text 2] ──> [Generate 2] ──┘
```

### 4. ControlNet Workflow

```
[Image Upload] ──> [ControlNet] ──┐
                                   ├──> [Generate] ──> [Output]
[Text Input] ──────────────────────┘
```

## 🎯 Ví dụ Workflows

### Text to Image cơ bản
```json
{
  "nodes": [
    {
      "id": "text-1",
      "type": "textInput",
      "data": {
        "config": {
          "text": "A beautiful landscape, digital art"
        }
      }
    },
    {
      "id": "gen-1",
      "type": "generateImage",
      "data": {
        "config": {
          "model": "stable-diffusion-xl",
          "steps": 30,
          "width": 1024,
          "height": 1024
        }
      }
    },
    {
      "id": "output-1",
      "type": "output"
    }
  ],
  "edges": [
    {
      "source": "text-1",
      "target": "gen-1",
      "sourceHandle": "text",
      "targetHandle": "prompt"
    },
    {
      "source": "gen-1",
      "target": "output-1",
      "sourceHandle": "image",
      "targetHandle": "image"
    }
  ]
}
```

## 🔧 Configuration

### Environment Variables

Tạo file `.env` trong root directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:7860

# Optional: API Keys cho cloud services
VITE_REPLICATE_API_KEY=your_key_here
VITE_STABILITY_API_KEY=your_key_here
```

### Customization

#### Thêm Node mới

1. Tạo component trong `src/components/nodes/`:
```tsx
// MyCustomNode.tsx
import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import BaseNode from './BaseNode'

function MyCustomNode(props: NodeProps) {
  return (
    <BaseNode
      {...props}
      icon={<YourIcon />}
      color="var(--node-custom)"
      handles={[
        { id: 'input', type: 'target', position: Position.Left },
        { id: 'output', type: 'source', position: Position.Right }
      ]}
    >
      {/* Your node content */}
    </BaseNode>
  )
}

export default memo(MyCustomNode)
```

2. Đăng ký trong `src/components/nodes/index.ts`:
```ts
import MyCustomNode from './MyCustomNode'

export const nodeTypes = {
  // ... existing nodes
  myCustom: MyCustomNode,
}

export const nodeTypeInfos = [
  // ... existing infos
  {
    type: 'myCustom',
    label: 'My Custom Node',
    description: 'Does something cool',
    category: 'transform',
    color: 'var(--node-custom)',
    icon: 'Sparkles',
  }
]
```

3. Thêm executor trong `src/engine/WorkflowEngine.ts`:
```ts
private async executeNodeByType(type: string, inputs: any, config: any) {
  switch (type) {
    // ... existing cases
    case 'myCustom':
      return this.executeMyCustom(inputs, config)
  }
}

private async executeMyCustom(inputs: any, config: any) {
  // Your logic here
  return {
    success: true,
    outputs: { result: 'something' }
  }
}
```

## 🎨 Styling

Ứng dụng sử dụng CSS Variables để dễ dàng customize:

```css
/* src/styles/index.css */
:root {
  --color-accent: #6366f1;
  --node-generate: #8b5cf6;
  --node-transform: #06b6d4;
  /* ... more variables */
}
```

## 📦 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **ReactFlow** - Node-based editor
- **Zustand** - State management
- **Framer Motion** - Animations
- **Vite** - Build tool
- **Lucide React** - Icons

## 🚧 Roadmap

- [ ] Real-time collaboration
- [ ] Cloud storage cho workflows
- [ ] More AI models (Midjourney, DALL-E 3)
- [ ] Video generation nodes
- [ ] Batch processing
- [ ] API marketplace
- [ ] Mobile app
- [ ] Plugin system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Credits

Inspired by:
- [ComfyUI](https://github.com/comfyanonymous/ComfyUI)
- [Weave AI](https://www.weave.ai/)
- [Freepik AI](https://www.freepik.com/ai)

## 📞 Support

Nếu bạn gặp vấn đề hoặc có câu hỏi, hãy tạo issue trên GitHub.

---

Made with ❤️ for the AI art community
