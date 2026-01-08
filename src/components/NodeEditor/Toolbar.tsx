import { Play, Square } from 'lucide-react'
import { Download, Trash2, Save, FolderOpen } from 'lucide-react'
import { useNodeStore, NodeData } from '@/store/useNodeStore'
import './Toolbar.css'

export default function Toolbar() {
    const { isRunning, runWorkflow, clearWorkflow, nodes } = useNodeStore()

    const handleRun = () => {
        if (!isRunning) {
            runWorkflow()
        }
    }

    const handleClear = () => {
        if (confirm('Bạn có chắc muốn xóa toàn bộ workflow?')) {
            clearWorkflow()
        }
    }

    const handleSave = () => {
        const workflow = {
            nodes: nodes,
            edges: useNodeStore.getState().edges,
            version: '1.0',
            timestamp: Date.now(),
        }

        const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `workflow-${Date.now()}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    const handleLoad = () => {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.json'
        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0]
            if (!file) return

            const reader = new FileReader()
            reader.onload = (event) => {
                try {
                    const workflow = JSON.parse(event.target?.result as string)
                    useNodeStore.getState().setNodes(workflow.nodes)
                    useNodeStore.getState().setEdges(workflow.edges)
                } catch (error) {
                    alert('Không thể load workflow: ' + error)
                }
            }
            reader.readAsText(file)
        }
        input.click()
    }

    const handleExport = () => {
        // Export tất cả output images
        const outputNodes = nodes.filter(n => n.type === 'output')
        if (outputNodes.length === 0) {
            alert('Không có output nào để export')
            return
        }

        outputNodes.forEach((node, index) => {
            const nodeData = node.data as NodeData
            const imageUrl = nodeData.inputs?.image as string | undefined
            if (imageUrl && typeof imageUrl === 'string') {
                const a = document.createElement('a')
                a.href = imageUrl
                a.download = `output-${index + 1}-${Date.now()}.png`
                a.click()
            }
        })
    }

    return (
        <div className="toolbar">
            <div className="toolbar-section">
                <button
                    className="toolbar-btn primary"
                    onClick={handleRun}
                    disabled={isRunning}
                    title="Chạy workflow (Ctrl+Enter)"
                >
                    {isRunning ? (
                        <>
                            <Square size={16} />
                            <span>Đang chạy...</span>
                        </>
                    ) : (
                        <>
                            <Play size={16} />
                            <span>Chạy</span>
                        </>
                    )}
                </button>

                <button
                    className="toolbar-btn"
                    onClick={handleClear}
                    disabled={isRunning}
                    title="Xóa toàn bộ"
                >
                    <Trash2 size={16} />
                    <span>Xóa</span>
                </button>
            </div>

            <div className="toolbar-divider" />

            <div className="toolbar-section">
                <button
                    className="toolbar-btn"
                    onClick={handleSave}
                    title="Lưu workflow"
                >
                    <Save size={16} />
                    <span>Lưu</span>
                </button>

                <button
                    className="toolbar-btn"
                    onClick={handleLoad}
                    title="Load workflow"
                >
                    <FolderOpen size={16} />
                    <span>Mở</span>
                </button>

                <button
                    className="toolbar-btn"
                    onClick={handleExport}
                    title="Export kết quả"
                >
                    <Download size={16} />
                    <span>Export</span>
                </button>
            </div>

            <div className="toolbar-divider" />

            <div className="toolbar-info">
                <span className="toolbar-stat">
                    {nodes.length} nodes
                </span>
                <span className="toolbar-stat">
                    {useNodeStore.getState().edges.length} connections
                </span>
            </div>
        </div>
    )
}
