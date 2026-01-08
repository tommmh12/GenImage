# Contributing Guide

Cảm ơn bạn đã quan tâm đến việc contribute cho dự án! 🎉

## 🚀 Quick Start

1. **Fork repository**
   ```bash
   # Click "Fork" button trên GitHub
   ```

2. **Clone fork của bạn**
   ```bash
   git clone https://github.com/YOUR_USERNAME/genimage.git
   cd genimage
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Tạo branch mới**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Make changes và test**
   ```bash
   npm run dev
   ```

6. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: add your feature"
   ```

7. **Push và tạo Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

## 📝 Commit Convention

Chúng tôi sử dụng [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: Tính năng mới
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style (formatting, không ảnh hưởng logic)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Thêm tests
- `chore`: Build process, dependencies

### Examples
```bash
feat(nodes): add video generation node
fix(workflow): resolve execution order bug
docs(readme): update installation guide
style(editor): improve node styling
refactor(api): simplify API service
perf(engine): optimize workflow execution
test(nodes): add unit tests for merge node
chore(deps): update react to v18.3.1
```

## 🏗️ Project Structure

```
genimage/
├── src/
│   ├── components/
│   │   ├── Layout/          # App layout
│   │   ├── NodeEditor/      # Node editor UI
│   │   └── nodes/           # Node components
│   ├── engine/              # Workflow execution engine
│   ├── services/            # API services
│   ├── store/               # State management (Zustand)
│   ├── pages/               # Page components
│   └── styles/              # Global styles
├── public/                  # Static assets
└── docs/                    # Documentation
```

## 🎯 Areas to Contribute

### 1. Thêm Node mới

Tạo file `src/components/nodes/YourNode.tsx`:

```typescript
import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { YourIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'

function YourNode(props: NodeProps<NodeData>) {
    const { id, data } = props
    const updateNode = useNodeStore((state) => state.updateNode)

    return (
        <BaseNode
            {...props}
            icon={<YourIcon size={16} />}
            color="var(--node-custom)"
            handles={[
                { id: 'input', type: 'target', position: Position.Left, label: 'input' },
                { id: 'output', type: 'source', position: Position.Right, label: 'output' },
            ]}
        >
            {/* Your node UI */}
        </BaseNode>
    )
}

export default memo(YourNode)
```

Đăng ký trong `src/components/nodes/index.ts`:

```typescript
import YourNode from './YourNode'

export const nodeTypes = {
    // ... existing
    yourNode: YourNode,
}

export const nodeTypeInfos = [
    // ... existing
    {
        type: 'yourNode',
        label: 'Your Node',
        description: 'What it does',
        category: 'transform',
        color: 'var(--node-custom)',
        icon: 'YourIcon',
    }
]
```

Thêm executor trong `src/engine/WorkflowEngine.ts`:

```typescript
private async executeNodeByType(type: string, inputs: any, config: any) {
    switch (type) {
        // ... existing cases
        case 'yourNode':
            return this.executeYourNode(inputs, config)
    }
}

private async executeYourNode(inputs: any, config: any) {
    // Your execution logic
    return {
        success: true,
        outputs: { result: 'something' }
    }
}
```

### 2. Cải thiện UI/UX

- Thêm animations
- Cải thiện responsive design
- Thêm keyboard shortcuts
- Cải thiện accessibility

### 3. Performance Optimization

- Optimize rendering
- Reduce bundle size
- Improve workflow execution speed
- Add caching

### 4. Documentation

- Cải thiện README
- Thêm tutorials
- Viết API docs
- Thêm code comments

### 5. Testing

- Unit tests cho nodes
- Integration tests cho workflow
- E2E tests
- Performance tests

### 6. Bug Fixes

- Check [Issues](https://github.com/YOUR_REPO/issues)
- Tìm bugs với label `bug`
- Fix và tạo PR

## 🧪 Testing

### Run tests
```bash
npm test
```

### Run tests với coverage
```bash
npm run test:coverage
```

### E2E tests
```bash
npm run test:e2e
```

## 📋 Code Style

### TypeScript
- Sử dụng TypeScript strict mode
- Định nghĩa types rõ ràng
- Tránh `any`, dùng `unknown` nếu cần

### React
- Functional components với hooks
- Memo cho performance
- Custom hooks cho logic reuse

### CSS
- Sử dụng CSS variables
- BEM naming convention
- Mobile-first approach

### Formatting
```bash
# Auto-format code
npm run lint
npm run lint:fix
```

## 🔍 Code Review Process

1. **Self-review**: Review code của bạn trước khi submit
2. **Tests**: Đảm bảo tests pass
3. **Documentation**: Update docs nếu cần
4. **PR Description**: Mô tả rõ ràng changes
5. **Respond to feedback**: Trả lời comments nhanh chóng

## 📦 Pull Request Guidelines

### PR Title
```
<type>(<scope>): <description>

Example:
feat(nodes): add video generation node
```

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] All tests passing

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings
```

## 🐛 Bug Reports

### Template
```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Screenshots
If applicable

## Environment
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Version: [e.g. 1.0.0]

## Additional Context
Any other information
```

## 💡 Feature Requests

### Template
```markdown
## Feature Description
Clear description of the feature

## Use Case
Why is this feature needed?

## Proposed Solution
How should it work?

## Alternatives Considered
Other approaches you've thought about

## Additional Context
Mockups, examples, etc.
```

## 🎓 Learning Resources

### React & TypeScript
- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### ReactFlow
- [ReactFlow Docs](https://reactflow.dev/)
- [ReactFlow Examples](https://reactflow.dev/examples)

### Stable Diffusion
- [Stable Diffusion Guide](https://stable-diffusion-art.com/)
- [ComfyUI Wiki](https://github.com/comfyanonymous/ComfyUI/wiki)

## 🤝 Community

### Communication
- GitHub Issues: Bug reports, feature requests
- GitHub Discussions: Questions, ideas
- Discord: Real-time chat (coming soon)

### Code of Conduct
- Be respectful
- Be constructive
- Be inclusive
- Help others

## 🏆 Recognition

Contributors sẽ được:
- Tên trong CONTRIBUTORS.md
- Mention trong release notes
- Badge trên profile (nếu có)

## ❓ Questions?

Nếu có câu hỏi:
1. Check [FAQ](docs/FAQ.md)
2. Search [Issues](https://github.com/YOUR_REPO/issues)
3. Ask in [Discussions](https://github.com/YOUR_REPO/discussions)
4. Create new issue

---

Cảm ơn bạn đã contribute! 🙏
