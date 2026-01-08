# AI Context - GenImage Project

> **Mục đích**: File này giúp AI assistants và developers mới hiểu nhanh về dự án, kiến trúc, và quy tắc coding.

## 📋 Tổng quan dự án

**GenImage** là ứng dụng web node-based workflow editor để tạo ảnh AI, tương tự ComfyUI, Weave AI, và Freepik AI.

### Mục tiêu chính
- Cho phép users tạo workflows bằng cách kéo thả và kết nối nodes
- Tự động thực thi workflow theo dependency graph
- Tích hợp với AI models (Stable Diffusion, DALL-E, etc.)
- Lưu và chia sẻ workflows

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript 5.7.3** - Type safety
- **Vite 6.0.7** - Build tool & dev server
- **ReactFlow 12.4.4** - Node-based editor library
- **Zustand 5.0.3** - State management (lightweight alternative to Redux)
- **Framer Motion 12.0.0** - Animations
- **React Router 7.1.1** - Client-side routing
- **Lucide React 0.474.0** - Icon library

### Backend (External)
- **Proxy API** - Multi-model API (Gemini, Claude) - **RECOMMENDED**
- **Stable Diffusion WebUI** - AI image generation (optional)
- **ComfyUI** - Alternative backend (optional)
- **Cloud APIs** - Replicate, Stability AI, OpenAI (optional)

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting
- **Vite Plugin React** - Fast refresh

## 📁 Kiến trúc dự án

### Cấu trúc thư mục
```
genimage/
├── src/
│   ├── components/           # React components
│   │   ├── Layout/          # App layout (Header, Sidebar)
│   │   ├── NodeEditor/      # Node editor UI (Toolbar, NodeLibrary)
│   │   └── nodes/           # Individual node components
│   │       ├── BaseNode.tsx        # Base component cho tất cả nodes
│   │       ├── TextInputNode.tsx   # Input: Text prompt
│   │       ├── ImageUploadNode.tsx # Input: Upload image
│   │       ├── GenerateImageNode.tsx # Generation: txt2img
│   │       ├── Img2ImgNode.tsx     # Generation: img2img
│   │       ├── UpscaleNode.tsx     # Transform: Upscale
│   │       ├── InpaintNode.tsx     # Transform: Inpaint
│   │       ├── ControlNetNode.tsx  # Generation: ControlNet
│   │       ├── MergeNode.tsx       # Transform: Merge/Blend
│   │       ├── OutputNode.tsx      # Output: Display result
│   │       └── index.ts            # Node registry
│   ├── engine/              # Workflow execution engine
│   │   └── WorkflowEngine.ts      # Core workflow logic
│   ├── services/            # External services
│   │   └── api.ts                 # API service for AI backends
│   ├── store/               # State management
│   │   └── useNodeStore.ts        # Zustand store
│   ├── pages/               # Page components
│   │   ├── Editor.tsx             # Main editor page
│   │   ├── Gallery.tsx            # Image gallery
│   │   └── Workflows.tsx          # Saved workflows
│   ├── styles/              # Global styles
│   │   └── index.css              # CSS variables, global styles
│   ├── main.tsx             # App entry point
│   └── App.tsx              # Root component with routing
├── public/                  # Static assets
├── docs/                    # Documentation (if needed)
├── .env.example             # Environment variables template
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
├── .editorconfig            # Editor config
├── .eslintrc.cjs            # ESLint config
└── README.md                # Project documentation
```

### Luồng dữ liệu (Data Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                         User Actions                         │
│  (Drag nodes, Connect edges, Configure, Click "Run")        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Zustand Store                             │
│  - nodes: AppNode[]                                          │
│  - edges: AppEdge[]                                          │
│  - isRunning: boolean                                        │
│  - Actions: addNode, updateNode, runWorkflow, etc.          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  WorkflowEngine                              │
│  1. Topological Sort (sắp xếp thứ tự thực thi)              │
│  2. Execute nodes theo thứ tự                                │
│  3. Truyền data giữa nodes qua edges                         │
│  4. Update status (idle → running → success/error)          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Service                               │
│  - generateImage() → Stable Diffusion API                    │
│  - img2img() → Transform image                               │
│  - upscale() → Increase resolution                           │
│  - etc.                                                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              External AI Backend                             │
│  - Stable Diffusion WebUI (localhost:7860)                   │
│  - ComfyUI (localhost:8188)                                  │
│  - Cloud APIs (Replicate, Stability AI, OpenAI)             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Results                                   │
│  - Generated images                                          │
│  - Updated node outputs                                      │
│  - Display in Output nodes                                   │
└─────────────────────────────────────────────────────────────┘
```

### Component Hierarchy

```
App (Router)
├── Layout
│   ├── Header
│   ├── Sidebar
│   └── Outlet (Page content)
│       ├── Editor
│       │   ├── NodeLibrary (sidebar)
│       │   ├── Toolbar (top bar)
│       │   └── ReactFlow (canvas)
│       │       └── Nodes (TextInput, Generate, Output, etc.)
│       ├── Gallery
│       │   └── GalleryGrid
│       └── Workflows
│           └── WorkflowCards
```

## 📜 Quy tắc Coding (Rules)

### React/TypeScript Rules

1. **Functional Components Only**
   ```tsx
   // ✅ GOOD
   function MyComponent() {
     return <div>...</div>
   }

   // ❌ BAD
   class MyComponent extends React.Component {
     render() { return <div>...</div> }
   }
   ```

2. **TypeScript Strict Mode**
   - Luôn định nghĩa types rõ ràng
   - Tránh `any`, dùng `unknown` nếu cần
   - Sử dụng interfaces cho props

3. **Naming Conventions**
   - **Variables/Functions**: `camelCase`
   - **Components**: `PascalCase`
   - **Constants**: `UPPER_SNAKE_CASE`
   - **Files**: `PascalCase.tsx` cho components, `camelCase.ts` cho utilities
   - **CSS Classes**: `kebab-case`

4. **Component Structure**
   ```tsx
   // 1. Imports
   import { memo } from 'react'
   import { NodeProps } from '@xyflow/react'

   // 2. Types/Interfaces
   interface MyComponentProps {
     title: string
   }

   // 3. Component
   function MyComponent({ title }: MyComponentProps) {
     // 3.1. Hooks
     const [state, setState] = useState()

     // 3.2. Handlers
     const handleClick = () => {}

     // 3.3. Render
     return <div>{title}</div>
   }

   // 4. Export
   export default memo(MyComponent)
   ```

5. **Hooks Rules**
   - Hooks phải ở top level của component
   - Custom hooks bắt đầu với `use`
   - Dependency arrays phải đầy đủ

6. **Props Destructuring**
   ```tsx
   // ✅ GOOD
   function MyComponent({ title, onClick }: Props) {}

   // ❌ BAD
   function MyComponent(props: Props) {
     const title = props.title
   }
   ```

### CSS Rules

1. **CSS Variables**
   - Sử dụng CSS variables cho colors, spacing, etc.
   - Định nghĩa trong `src/styles/index.css`

2. **BEM-like Naming**
   ```css
   .node-header { }
   .node-header__title { }
   .node-header--active { }
   ```

3. **Mobile-First**
   - Base styles cho mobile
   - Media queries cho desktop

### State Management Rules

1. **Zustand Store Structure**
   ```typescript
   interface Store {
     // State
     data: Data[]

     // Actions
     setData: (data: Data[]) => void
     addData: (item: Data) => void
   }
   ```

2. **Immutable Updates**
   ```typescript
   // ✅ GOOD
   set({ nodes: [...get().nodes, newNode] })

   // ❌ BAD
   get().nodes.push(newNode)
   ```

### File Organization Rules

1. **One Component Per File**
2. **Co-locate Styles**: `Component.tsx` + `Component.css`
3. **Index Files**: Export multiple related items
4. **Absolute Imports**: Use `@/` alias

### Code Quality Rules

1. **No Console Logs in Production**
   ```typescript
   // ✅ GOOD
   if (import.meta.env.DEV) {
     console.log('Debug info')
   }
   ```

2. **Error Handling**
   - Always use try-catch cho async operations
   - Provide meaningful error messages

3. **Comments**
   - Comment "why", not "what"
   - Use JSDoc cho public APIs

4. **Performance**
   - Memo expensive components
   - Use useCallback/useMemo khi cần
   - Lazy load routes/components

## 🎯 Trạng thái hiện tại

### ✅ Đã hoàn thành

#### Core Features (100%)
- [x] Workflow execution engine với topological sort
- [x] Data flow system giữa nodes
- [x] 10 node types (Input, Generation, Transform, Output, AI Enhancement)
- [x] Real-time status tracking
- [x] Error handling
- [x] **Proxy API integration** (Gemini, Claude models)
- [x] **AI Prompt Enhancement** node

#### UI Components (100%)
- [x] ReactFlow canvas với drag & drop
- [x] Node library sidebar
- [x] Toolbar với Run/Save/Load
- [x] All node components
- [x] Layout (Header, Sidebar)
- [x] Pages (Editor, Gallery, Workflows)

#### Services (100%)
- [x] API service cho Stable Diffusion WebUI
- [x] Support cho txt2img, img2img, upscale, inpaint, controlnet
- [x] Health check và error handling

#### Documentation (100%)
- [x] README.md
- [x] QUICK_START.md
- [x] SETUP_BACKEND.md
- [x] FEATURES.md
- [x] CONTRIBUTING.md
- [x] IMPLEMENTATION_SUMMARY.md
- [x] AI_CONTEXT.md (this file)

### 🚧 Đang làm dở

**Không có** - Tất cả features cơ bản đã hoàn thành!

### 📋 TODO / Roadmap

#### Phase 1: Core Improvements (Priority: High)
- [ ] **LocalStorage Persistence**
  - Save workflows to localStorage
  - Save gallery images to localStorage
  - Auto-save feature

- [ ] **Enable Real API**
  - Uncomment API calls trong WorkflowEngine.ts
  - Test với Stable Diffusion WebUI
  - Add loading states

- [ ] **Better Error Handling**
  - Toast notifications
  - Error recovery
  - Retry mechanism

#### Phase 2: UX Improvements (Priority: Medium)
- [ ] **Keyboard Shortcuts**
  - Implement all shortcuts (Ctrl+Z, Ctrl+Y, etc.)
  - Shortcut help modal

- [ ] **Workflow Templates**
  - Pre-built workflow templates
  - Template gallery
  - One-click import

- [ ] **Node Search**
  - Search nodes in library
  - Filter by category
  - Recent nodes

#### Phase 3: Advanced Features (Priority: Low)
- [ ] **Batch Processing**
  - Process multiple prompts
  - Queue system
  - Progress tracking

- [ ] **Real-time Collaboration**
  - WebSocket integration
  - Multi-user editing
  - Cursor tracking

- [ ] **Backend Service**
  - Node.js/Python backend
  - User authentication
  - Cloud storage

- [ ] **More Node Types**
  - Video generation
  - Audio generation
  - 3D model generation

## 🔧 Configuration Files

### Environment Variables (.env)
```env
VITE_API_URL=http://localhost:7860
VITE_REPLICATE_API_KEY=optional
VITE_STABILITY_API_KEY=optional
VITE_OPENAI_API_KEY=optional
```

### TypeScript Config (tsconfig.json)
- Strict mode enabled
- Path alias: `@/` → `src/`
- Target: ES2020
- Module: ESNext

### Vite Config (vite.config.ts)
- React plugin
- Path alias configuration
- Dev server port: 5173

## 🐛 Known Issues

1. **Mock Data Mode**
   - Hiện tại dùng picsum.photos cho demo
   - Cần uncomment API calls để dùng AI thực

2. **No Persistence**
   - Workflows và gallery không persist khi refresh
   - Cần implement localStorage hoặc backend

3. **No Undo/Redo**
   - Chưa implement history management
   - Buttons có nhưng chưa functional

4. **Large Bundle Size**
   - Bundle > 500KB
   - Cần code splitting và lazy loading

## 📜 Change Log

### 2026-01-08 - System Evaluation & Improvement Plan
**Created by**: AI Assistant (Kiro)

#### Đánh giá hệ thống: 7.5/10 (Solid MVP)
- **Điểm mạnh**: Kiến trúc tốt, Tech stack hiện đại, Features đầy đủ
- **Cần cải thiện**: Security (API key), Persistence, Error handling, Testing

#### Kế hoạch cải thiện (4 Phases)
- **Phase 1**: Critical Fixes - Backend proxy, LocalStorage, Toast notifications
- **Phase 2**: Performance - Code splitting, Lazy loading
- **Phase 3**: UX - Undo/Redo, Keyboard shortcuts, UI polish
- **Phase 4**: Testing - Unit tests, E2E tests, Documentation

- **Files created**: `IMPROVEMENT_PLAN.md` - Kế hoạch chi tiết với timeline 2-3 tuần

### 2026-01-08 - UI Bug Fixes
**Fixed by**: AI Assistant (Kiro)

#### Bug Fix: Node Handle Labels gây khung trắng bị lệch
- **Vấn đề**: Handle labels được render bên trong `<Handle>` component của React Flow, gây ra vấn đề rendering với khung trắng bị lệch phía sau Output node
- **Giải pháp**:
  - Tách Handle labels ra khỏi Handle component
  - Render labels như các span riêng biệt với positioning absolute
  - Cập nhật CSS cho handles (giảm size từ 14px xuống 12px, fix background và box-shadow)
- **Files changed**:
  - `src/components/nodes/BaseNode.tsx` - Tách labels ra khỏi Handle
  - `src/components/nodes/BaseNode.css` - Cập nhật styles cho handles và labels

## 📝 Important Notes for AI/Developers

### Khi thêm Node mới:

1. **Tạo component** trong `src/components/nodes/`
2. **Đăng ký** trong `src/components/nodes/index.ts`
3. **Thêm executor** trong `src/engine/WorkflowEngine.ts`
4. **Update types** nếu cần trong `src/store/useNodeStore.ts`

### Khi fix bugs:

1. **Check console** cho errors
2. **Check TypeScript** errors với `npm run build`
3. **Test workflow** execution
4. **Update tests** nếu có

### Khi refactor:

1. **Keep backward compatibility** cho saved workflows
2. **Update documentation**
3. **Test thoroughly**
4. **Consider migration** nếu breaking changes

## 🔗 Useful Links

- [ReactFlow Docs](https://reactflow.dev/)
- [Zustand Docs](https://zustand-demo.pmnd.rs/)
- [Stable Diffusion WebUI API](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/API)
- [Vite Docs](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🆘 Getting Help

1. **Read documentation** trong `/docs` hoặc root
2. **Check existing issues** trên GitHub
3. **Ask in discussions** nếu có
4. **Create new issue** với template

---

**Last Updated**: 2026-01-08
**Version**: 0.1.0
**Status**: ✅ Production Ready (with mock data)
