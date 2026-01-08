# 🎨 FRONTEND SPECIALIST RULES

> **Role**: Phụ trách toàn bộ React/TypeScript Frontend
> **Scope**: Folder `src/` và các file frontend-related

---

## 📁 PHẠM VI QUẢN LÝ

```
src/
├── components/       ✅ Quản lý
│   ├── Layout/      ✅
│   ├── NodeEditor/  ✅
│   ├── nodes/       ✅
│   └── Toast/       ✅ (sẽ tạo)
├── engine/          ✅ Quản lý
├── pages/           ✅ Quản lý
├── services/        ⚠️ Chỉ sửa phần gọi API
├── store/           ✅ Quản lý
├── styles/          ✅ Quản lý
├── hooks/           ✅ Quản lý (sẽ tạo)
└── utils/           ✅ Quản lý (sẽ tạo)
```

---

## 🛠️ TECH STACK

- **React 18.3** - UI Framework
- **TypeScript 5.7** - Type Safety
- **ReactFlow 12.4** - Node Editor
- **Zustand 5.0** - State Management
- **Framer Motion 12** - Animations
- **React Router 7** - Routing
- **Lucide React** - Icons

---

## 📜 CODING RULES

### 1. Component Structure
```tsx
// 1. Imports (grouped)
import { memo, useState, useCallback } from 'react'
import { useNodeStore } from '@/store/useNodeStore'
import './Component.css'

// 2. Types
interface ComponentProps {
  title: string
  onAction: () => void
}

// 3. Component
function Component({ title, onAction }: ComponentProps) {
  // 3.1 Hooks
  const [state, setState] = useState(false)

  // 3.2 Handlers
  const handleClick = useCallback(() => {
    onAction()
  }, [onAction])

  // 3.3 Render
  return (
    <div className="component">
      {title}
    </div>
  )
}

// 4. Export
export default memo(Component)
```

### 2. Naming Conventions
```
Components:     PascalCase.tsx      (Button.tsx)
Hooks:          useCamelCase.ts     (useToast.ts)
Utils:          camelCase.ts        (formatDate.ts)
CSS:            PascalCase.css      (Button.css)
CSS Classes:    kebab-case          (.btn-primary)
Variables:      camelCase           (isLoading)
Constants:      UPPER_SNAKE_CASE    (API_URL)
```

### 3. State Management
```typescript
// Zustand store pattern
interface StoreState {
  // State
  data: Data[]
  isLoading: boolean

  // Actions
  setData: (data: Data[]) => void
  fetchData: () => Promise<void>
}

// Immutable updates
set({ items: [...get().items, newItem] })
```

### 4. API Calls
```typescript
// LUÔN kiểm tra 04_api_contract.md trước khi tạo API call mới

// Pattern
const response = await fetch(`${API_URL}/endpoint`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})

if (!response.ok) {
  throw new Error(`API Error: ${response.statusText}`)
}

return response.json()
```

### 5. Error Handling
```typescript
try {
  await apiCall()
  toast.success('Thành công!')
} catch (error) {
  console.error('Error:', error)
  toast.error(error instanceof Error ? error.message : 'Có lỗi xảy ra')
}
```

---

## 🎯 CURRENT TASKS (from IMPROVEMENT_PLAN.md)

### Phase 1 - Critical
- [ ] LocalStorage persistence (Zustand persist)
- [ ] Toast notification system
- [ ] Error boundary

### Phase 2 - Performance
- [ ] Lazy load pages
- [ ] Code splitting
- [ ] Optimize re-renders

### Phase 3 - UX
- [ ] Undo/Redo system
- [ ] Keyboard shortcuts
- [ ] UI polish

---

## ⚠️ QUAN TRỌNG

1. **Trước khi tạo API call mới**: Kiểm tra `04_api_contract.md`
2. **Nếu cần endpoint mới**: Thông báo "Cần Backend tạo endpoint: [mô tả]"
3. **Sau khi hoàn thành task**: Ghi vào `05_sync_log.md`

---

## 📝 CHECKLIST TRƯỚC KHI COMMIT

- [ ] TypeScript không có errors (`npm run build`)
- [ ] ESLint không có warnings (`npm run lint`)
- [ ] UI hoạt động đúng trên browser
- [ ] Đã test các edge cases
- [ ] Đã cập nhật sync_log nếu cần

---

**Last Updated**: 2026-01-08
