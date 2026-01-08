# Architecture Documentation

## 🏗️ System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                │
│  │   Pages    │  │ Components │  │   Store    │                │
│  │  (Routes)  │  │   (UI)     │  │ (Zustand)  │                │
│  └────────────┘  └────────────┘  └────────────┘                │
│         │               │                │                       │
│         └───────────────┴────────────────┘                       │
│                         │                                        │
│                         ▼                                        │
│              ┌──────────────────────┐                           │
│              │  Workflow Engine     │                           │
│              │  (Business Logic)    │                           │
│              └──────────────────────┘                           │
│                         │                                        │
│                         ▼                                        │
│              ┌──────────────────────┐                           │
│              │    API Service       │                           │
│              │  (HTTP Client)       │                           │
│              └──────────────────────┘                           │
└─────────────────────────┬───────────────────────────────────────┘
                          │ HTTP/REST
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External AI Backend                           │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │ Stable Diffusion │  │    ComfyUI       │                    │
│  │     WebUI        │  │                  │                    │
│  │  (localhost:7860)│  │ (localhost:8188) │                    │
│  └──────────────────┘  └──────────────────┘                    │
│                                                                  │
│  ┌──────────────────────────────────────────┐                  │
│  │         Cloud APIs (Optional)            │                  │
│  │  Replicate | Stability AI | OpenAI      │                  │
│  └──────────────────────────────────────────┘                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📦 Module Architecture

### 1. Presentation Layer (UI)

#### Pages (`src/pages/`)
Các page components chính của ứng dụng:

- **Editor.tsx**: Main workflow editor
  - Chứa ReactFlow canvas
  - Node library sidebar
  - Toolbar
  - Xử lý drag & drop events

- **Gallery.tsx**: Image gallery
  - Grid layout
  - Search/filter
  - Download/delete actions

- **Workflows.tsx**: Saved workflows management
  - Workflow cards
  - Import/export
  - Load workflow to editor

#### Components (`src/components/`)

**Layout Components** (`Layout/`)
- `Layout.tsx`: Root layout với routing
- `Header.tsx`: Top navigation bar
- `Sidebar.tsx`: Left sidebar navigation

**Node Editor Components** (`NodeEditor/`)
- `NodeLibrary.tsx`: Draggable node library
- `Toolbar.tsx`: Workflow controls (Run, Save, Load, Export)

**Node Components** (`nodes/`)
- `BaseNode.tsx`: Base component với common UI
- Individual nodes: `TextInputNode`, `GenerateImageNode`, etc.
- `index.ts`: Node registry và metadata

### 2. Business Logic Layer

#### Workflow Engine (`src/engine/`)

**WorkflowEngine.ts** - Core workflow execution logic:

```typescript
class WorkflowEngine {
  // 1. Graph Analysis
  private topologicalSort(): string[]

  // 2. Data Flow
  private getNodeInputs(nodeId: string): Record<string, any>

  // 3. Execution
  private async executeNode(nodeId: string): Promise<ExecutionResult>
  private async executeNodeByType(type: string, inputs, config): Promise<ExecutionResult>

  // 4. Node Executors
  private async executeTextInput(config): Promise<ExecutionResult>
  private async executeGenerateImage(inputs, config): Promise<ExecutionResult>
  private async executeImg2Img(inputs, config): Promise<ExecutionResult>
  // ... more executors

  // 5. Public API
  async execute(onProgress?: ProgressCallback): Promise<boolean>
  getResults(): Map<string, Record<string, any>>
}
```

**Execution Flow**:
```
1. topologicalSort() → Sắp xếp nodes theo dependency
2. For each node in order:
   a. getNodeInputs() → Lấy inputs từ connected nodes
   b. executeNodeByType() → Gọi executor tương ứng
   c. Save outputs → Lưu kết quả cho nodes tiếp theo
   d. onProgress() → Update UI status
3. Return success/failure
```

### 3. State Management Layer

#### Zustand Store (`src/store/`)

**useNodeStore.ts** - Global state management:

```typescript
interface NodeState {
  // State
  nodes: AppNode[]
  edges: AppEdge[]
  isRunning: boolean
  selectedNode: string | null

  // Actions
  setNodes: (nodes: AppNode[]) => void
  setEdges: (edges: AppEdge[]) => void
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  addNode: (node: AppNode) => void
  updateNode: (nodeId: string, data: Partial<NodeData>) => void
  deleteNode: (nodeId: string) => void
  selectNode: (nodeId: string | null) => void
  runWorkflow: () => Promise<void>
  clearWorkflow: () => void
}
```

**State Flow**:
```
User Action → Store Action → State Update → React Re-render
     ↓
  (if needed)
     ↓
Workflow Engine → API Service → Backend → Update State
```

### 4. Service Layer

#### API Service (`src/services/`)

**api.ts** - HTTP client cho AI backends:

```typescript
class APIService {
  private baseURL: string

  // Text to Image
  async generateImage(request: GenerateImageRequest): Promise<GenerateImageResponse>

  // Image to Image
  async img2img(request: Img2ImgRequest): Promise<GenerateImageResponse>

  // Upscale
  async upscale(request: UpscaleRequest): Promise<string>

  // Inpaint
  async inpaint(request: InpaintRequest): Promise<GenerateImageResponse>

  // ControlNet
  async controlNet(request: ControlNetRequest): Promise<GenerateImageResponse>

  // Utilities
  async getModels(): Promise<string[]>
  async checkHealth(): Promise<boolean>
}
```

## 🔄 Data Flow Patterns

### Pattern 1: Node Creation

```
User drags node from library
    ↓
onDrop event in Editor.tsx
    ↓
Create node object with:
  - Unique ID
  - Type
  - Position
  - Initial data
    ↓
store.addNode(newNode)
    ↓
Zustand updates nodes array
    ↓
ReactFlow re-renders with new node
```

### Pattern 2: Node Connection

```
User drags from output handle to input handle
    ↓
onConnect event in ReactFlow
    ↓
Create edge object:
  - source: source node ID
  - target: target node ID
  - sourceHandle: output handle ID
  - targetHandle: input handle ID
    ↓
store.onConnect(connection)
    ↓
Zustand adds edge to edges array
    ↓
ReactFlow renders connection line
```

### Pattern 3: Workflow Execution

```
User clicks "Run" button
    ↓
store.runWorkflow()
    ↓
Create WorkflowEngine instance
    ↓
engine.execute(progressCallback)
    ↓
For each node:
  1. Update status to "running"
  2. Get inputs from connected nodes
  3. Execute node logic
  4. Save outputs
  5. Update status to "success"/"error"
    ↓
Update UI with results
```

### Pattern 4: Data Propagation

```
Node A completes execution
    ↓
Outputs saved: { image: "data:image/png;base64,..." }
    ↓
Node B starts execution
    ↓
getNodeInputs(nodeB.id)
    ↓
Find edges where target = nodeB.id
    ↓
For each edge:
  - Get source node outputs
  - Map sourceHandle → targetHandle
  - Collect all inputs
    ↓
Execute Node B with collected inputs
```

## 🎨 Component Patterns

### Pattern 1: Node Component Structure

```tsx
// 1. Imports
import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'

// 2. Component
function MyNode(props: NodeProps) {
    // 2.1. Extract props
    const { id, data: rawData } = props
    const data = rawData as NodeData

    // 2.2. Get store actions
    const updateNode = useNodeStore((state) => state.updateNode)

    // 2.3. Event handlers
    const handleChange = (value: string) => {
        updateNode(id, {
            config: { ...data.config, value },
            outputs: { result: value }
        })
    }

    // 2.4. Render
    return (
        <BaseNode
            {...props}
            icon={<Icon />}
            color="var(--node-color)"
            handles={[
                { id: 'input', type: 'target', position: Position.Left },
                { id: 'output', type: 'source', position: Position.Right }
            ]}
        >
            {/* Node content */}
        </BaseNode>
    )
}

// 3. Export with memo
export default memo(MyNode)
```

### Pattern 2: Store Usage

```tsx
// ✅ GOOD: Select only needed state
const nodes = useNodeStore((state) => state.nodes)
const addNode = useNodeStore((state) => state.addNode)

// ❌ BAD: Select entire store (causes unnecessary re-renders)
const store = useNodeStore()
```

### Pattern 3: Async Operations

```tsx
const handleRun = async () => {
    try {
        setLoading(true)
        await runWorkflow()
        toast.success('Workflow completed!')
    } catch (error) {
        console.error('Workflow error:', error)
        toast.error('Workflow failed')
    } finally {
        setLoading(false)
    }
}
```

## 🔐 Security Considerations

### 1. API Keys
- Store trong environment variables
- Never commit to git
- Use `.env.local` cho development

### 2. User Input Validation
- Validate prompts (length, content)
- Sanitize file uploads
- Validate workflow JSON structure

### 3. CORS
- Backend phải enable CORS cho frontend origin
- Use `--cors-allow-origins` flag

### 4. Rate Limiting
- Implement client-side rate limiting
- Queue requests
- Show appropriate errors

## 📊 Performance Optimization

### 1. Component Optimization
```tsx
// Memo expensive components
export default memo(ExpensiveComponent)

// Memo callbacks
const handleClick = useCallback(() => {}, [deps])

// Memo computed values
const expensiveValue = useMemo(() => compute(), [deps])
```

### 2. Code Splitting
```tsx
// Lazy load routes
const Gallery = lazy(() => import('./pages/Gallery'))
const Workflows = lazy(() => import('./pages/Workflows'))
```

### 3. Image Optimization
- Use WebP format
- Lazy load images
- Implement virtual scrolling for gallery
- Cache generated images

### 4. Bundle Optimization
- Tree shaking
- Dynamic imports
- Minimize dependencies
- Use production builds

## 🧪 Testing Strategy

### Unit Tests
- Node executors
- Utility functions
- Store actions

### Integration Tests
- Workflow execution
- API service
- Component interactions

### E2E Tests
- Complete workflows
- User flows
- Error scenarios

## 📈 Scalability Considerations

### Frontend Scalability
- Virtual scrolling cho large workflows
- Pagination cho gallery
- Lazy loading
- Service workers cho offline support

### Backend Scalability
- Queue system cho multiple requests
- Load balancing
- Caching layer
- CDN cho static assets

## 🔧 Maintenance Guidelines

### Adding New Features
1. Update AI_CONTEXT.md
2. Add to FEATURES.md
3. Update ARCHITECTURE.md if needed
4. Write tests
5. Update documentation

### Refactoring
1. Keep backward compatibility
2. Update types
3. Update tests
4. Update documentation
5. Consider migration path

### Debugging
1. Check browser console
2. Check network tab
3. Check React DevTools
4. Check Zustand DevTools
5. Add logging in development

---

**Last Updated**: 2026-01-08
**Version**: 0.1.0
