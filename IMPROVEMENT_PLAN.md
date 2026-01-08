# 🚀 KẾ HOẠCH CẢI THIỆN GENIMAGE

> **Mục tiêu**: Nâng cấp từ MVP (7.5/10) lên Production-Ready (9/10)
> **Timeline**: 4 Phases, ~2-3 tuần

---

## 📋 TỔNG QUAN CÁC VẤN ĐỀ

| # | Vấn đề | Mức độ | Priority |
|---|--------|--------|----------|
| 1 | API key hardcoded (Security) | 🔴 Critical | P0 |
| 2 | Không có persistence | 🔴 Critical | P0 |
| 3 | Error handling yếu | 🟠 High | P1 |
| 4 | Bundle size lớn (520KB) | 🟠 High | P1 |
| 5 | Không có Undo/Redo | 🟡 Medium | P2 |
| 6 | Không có keyboard shortcuts | 🟡 Medium | P2 |
| 7 | Không có tests | 🟡 Medium | P2 |
| 8 | UI cần polish | 🟢 Low | P3 |

---

## 🔥 PHASE 1: CRITICAL FIXES (3-4 ngày)

### 1.1 Security - API Key Protection

**Vấn đề**: API key exposed trong client-side code
```typescript
// ❌ Hiện tại - KHÔNG AN TOÀN
this.apiKey = 'sk-3dc4dfe17015438293c5471f6fb61eac'
```

**Giải pháp**: Tạo simple backend proxy

```
Cấu trúc mới:
genimage/
├── frontend/          # React app (hiện tại)
└── backend/           # New: Simple proxy server
    ├── server.js      # Express server
    ├── package.json
    └── .env           # API keys (gitignored)
```

**Tasks:**
- [ ] Tạo folder `backend/`
- [ ] Setup Express server với CORS
- [ ] Tạo proxy endpoints: `/api/generate`, `/api/chat`
- [ ] Move API keys sang backend `.env`
- [ ] Update frontend để gọi qua proxy
- [ ] Add rate limiting (express-rate-limit)

**Files cần tạo/sửa:**
```
backend/
├── server.js
├── package.json
├── .env.example
└── routes/
    └── api.js

frontend/
├── src/services/proxyApi.ts  (update)
└── .env                       (update)
```

**Estimated time**: 1 ngày

---

### 1.2 Persistence - LocalStorage

**Vấn đề**: Mất data khi refresh browser

**Giải pháp**: Zustand persist middleware

```typescript
// ✅ Giải pháp
import { persist } from 'zustand/middleware'

export const useNodeStore = create(
  persist(
    (set, get) => ({
      // ... store logic
    }),
    {
      name: 'genimage-storage',
      partialize: (state) => ({
        nodes: state.nodes,
        edges: state.edges,
        // Không lưu isRunning, selectedNode
      }),
    }
  )
)
```

**Tasks:**
- [ ] Add zustand persist middleware
- [ ] Implement auto-save (debounced)
- [ ] Add "Last saved" indicator
- [ ] Add manual save/load to localStorage
- [ ] Add export/import workflow files
- [ ] Gallery persistence (saved images)

**Files cần sửa:**
```
src/store/useNodeStore.ts
src/store/useGalleryStore.ts (new)
src/components/NodeEditor/Toolbar.tsx
```

**Estimated time**: 1 ngày

---

### 1.3 Error Handling - Toast Notifications

**Vấn đề**: Errors chỉ log ra console, user không biết

**Giải pháp**: Toast notification system

```typescript
// Tạo simple toast system (không cần thư viện)
interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  duration?: number
}
```

**Tasks:**
- [ ] Tạo Toast component
- [ ] Tạo useToast hook/store
- [ ] Add toast cho: workflow success/error, save/load, API errors
- [ ] Add Error Boundary cho React errors
- [ ] Improve error messages (user-friendly)

**Files cần tạo:**
```
src/components/Toast/
├── Toast.tsx
├── Toast.css
└── useToast.ts

src/components/ErrorBoundary.tsx
```

**Estimated time**: 1 ngày

---

## ⚡ PHASE 2: PERFORMANCE (2-3 ngày)

### 2.1 Code Splitting & Lazy Loading

**Vấn đề**: Bundle 520KB, load chậm

**Giải pháp**:

```typescript
// ✅ Lazy load pages
const Editor = lazy(() => import('./pages/Editor'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Workflows = lazy(() => import('./pages/Workflows'))

// ✅ Lazy load heavy components
const ReactFlow = lazy(() => import('@xyflow/react').then(m => ({ default: m.ReactFlow })))
```

**Tasks:**
- [ ] Lazy load pages với React.lazy
- [ ] Add Suspense với loading skeleton
- [ ] Lazy load node types (dynamic import)
- [ ] Analyze bundle với `vite-bundle-visualizer`
- [ ] Tree shake unused icons từ lucide-react

**Target**: Bundle < 300KB initial load

**Estimated time**: 1 ngày

---

### 2.2 Optimize Re-renders

**Tasks:**
- [ ] Add React.memo cho tất cả nodes
- [ ] useCallback cho event handlers
- [ ] useMemo cho expensive computations
- [ ] Virtualize node library nếu nhiều nodes

**Estimated time**: 0.5 ngày

---

## 🎯 PHASE 3: UX IMPROVEMENTS (3-4 ngày)

### 3.1 Undo/Redo System

**Giải pháp**: Temporal state với history stack

```typescript
interface HistoryState {
  past: Snapshot[]
  present: Snapshot
  future: Snapshot[]
}

// Actions
undo(): void
redo(): void
canUndo: boolean
canRedo: boolean
```

**Tasks:**
- [ ] Tạo history middleware cho Zustand
- [ ] Implement undo (Ctrl+Z)
- [ ] Implement redo (Ctrl+Y / Ctrl+Shift+Z)
- [ ] Limit history size (50 states)
- [ ] Update toolbar buttons

**Estimated time**: 1.5 ngày

---

### 3.2 Keyboard Shortcuts

```typescript
const shortcuts = {
  'Ctrl+Z': undo,
  'Ctrl+Y': redo,
  'Ctrl+S': saveWorkflow,
  'Ctrl+O': loadWorkflow,
  'Ctrl+Enter': runWorkflow,
  'Delete': deleteSelectedNodes,
  'Ctrl+A': selectAll,
  'Ctrl+D': duplicateSelected,
  'Escape': deselectAll,
}
```

**Tasks:**
- [ ] Tạo useKeyboardShortcuts hook
- [ ] Implement tất cả shortcuts
- [ ] Add shortcut hints trong tooltips
- [ ] Tạo Keyboard Shortcuts modal (?)

**Estimated time**: 1 ngày

---

### 3.3 UI Polish

**Tasks:**
- [ ] Loading skeletons cho images
- [ ] Better node connection animations
- [ ] Drag preview khi kéo node từ library
- [ ] Context menu (right-click) cho nodes
- [ ] Node grouping/commenting
- [ ] Zoom controls improvements
- [ ] Mobile responsive (basic)

**Estimated time**: 1.5 ngày

---

## 🧪 PHASE 4: TESTING & DOCS (2-3 ngày)

### 4.1 Unit Tests

**Setup**: Vitest + React Testing Library

```typescript
// Example test
describe('WorkflowEngine', () => {
  it('should execute nodes in correct order', async () => {
    const engine = new WorkflowEngine(nodes, edges)
    const result = await engine.execute()
    expect(result).toBe(true)
  })
})
```

**Tasks:**
- [ ] Setup Vitest
- [ ] Test WorkflowEngine (topological sort, execution)
- [ ] Test useNodeStore (actions)
- [ ] Test API services (mock)
- [ ] Target: 60% coverage cho core logic

**Estimated time**: 1.5 ngày

---

### 4.2 E2E Tests (Optional)

**Setup**: Playwright

**Tasks:**
- [ ] Test basic workflow: create → connect → run
- [ ] Test save/load workflow
- [ ] Test error scenarios

**Estimated time**: 1 ngày

---

### 4.3 Documentation Updates

**Tasks:**
- [ ] Update README với new features
- [ ] API documentation
- [ ] Contributing guide update
- [ ] Add CHANGELOG.md

**Estimated time**: 0.5 ngày

---

## 📅 TIMELINE TỔNG HỢP

```
Week 1:
├── Day 1-2: Phase 1.1 - Backend Proxy (Security)
├── Day 3: Phase 1.2 - LocalStorage Persistence
├── Day 4: Phase 1.3 - Toast Notifications
└── Day 5: Phase 2.1 - Code Splitting

Week 2:
├── Day 1-2: Phase 3.1 - Undo/Redo
├── Day 2-3: Phase 3.2 - Keyboard Shortcuts
├── Day 3-4: Phase 3.3 - UI Polish
└── Day 5: Phase 4.1 - Unit Tests

Week 3 (Optional):
├── Day 1-2: Phase 4.2 - E2E Tests
├── Day 3: Phase 4.3 - Documentation
└── Day 4-5: Bug fixes & Polish
```

---

## 🎯 SUCCESS METRICS

| Metric | Before | Target |
|--------|--------|--------|
| Security Score | 5/10 | 9/10 |
| Bundle Size | 520KB | <300KB |
| Test Coverage | 0% | 60% |
| Lighthouse Performance | ~70 | >90 |
| User Data Loss | 100% on refresh | 0% |

---

## 🚀 QUICK WINS (Có thể làm ngay)

Nếu muốn bắt đầu ngay, đây là những việc có thể làm trong 1-2 giờ:

1. **LocalStorage persistence** - Thêm zustand persist (30 phút)
2. **Toast notifications** - Simple toast component (1 giờ)
3. **Lazy load pages** - React.lazy + Suspense (30 phút)
4. **Remove hardcoded API key** - Move to .env (15 phút)

---

## ❓ CÂU HỎI CHO BẠN

1. **Backend**: Bạn muốn dùng Node.js/Express hay Python/FastAPI cho backend proxy?
2. **Priority**: Muốn focus vào Security trước hay UX trước?
3. **Testing**: Có cần E2E tests không hay chỉ unit tests?
4. **Timeline**: Có deadline cụ thể không?

---

**Bạn muốn tôi bắt đầu implement phase nào trước?**
