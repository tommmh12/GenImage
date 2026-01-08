import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Upload, Download, Trash2, GitBranch, Image as ImageIcon } from 'lucide-react'
import './Workflows.css'

interface SavedWorkflow {
    id: string
    name: string
    description?: string
    thumbnail?: string
    nodeCount: number
    edgeCount: number
    createdAt: number
    updatedAt: number
}

export default function Workflows() {
    const navigate = useNavigate()
    const [workflows] = useState<SavedWorkflow[]>([
        // Mock data - trong thực tế sẽ load từ localStorage hoặc backend
    ])

    const handleNew = () => {
        navigate('/editor')
    }

    const handleImport = () => {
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
                    // TODO: Save to store and navigate to editor
                    console.log('Imported workflow:', workflow)
                    navigate('/editor')
                } catch (error) {
                    alert('Không thể import workflow: ' + error)
                }
            }
            reader.readAsText(file)
        }
        input.click()
    }

    const handleLoad = (workflow: SavedWorkflow) => {
        // TODO: Load workflow to store
        console.log('Load workflow:', workflow)
        navigate('/editor')
    }

    const handleExport = (workflow: SavedWorkflow, e: React.MouseEvent) => {
        e.stopPropagation()
        // TODO: Export workflow
        console.log('Export workflow:', workflow)
    }

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.stopPropagation()
        if (confirm('Bạn có chắc muốn xóa workflow này?')) {
            // TODO: Delete workflow
            console.log('Delete workflow:', id)
        }
    }

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp)
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    return (
        <div className="workflows-container">
            <div className="workflows-header">
                <h1>Workflows</h1>
                <div className="workflows-actions">
                    <button className="workflows-btn secondary" onClick={handleImport}>
                        <Upload size={18} />
                        <span>Import</span>
                    </button>
                    <button className="workflows-btn" onClick={handleNew}>
                        <Plus size={18} />
                        <span>Tạo mới</span>
                    </button>
                </div>
            </div>

            {workflows.length === 0 ? (
                <div className="workflows-empty">
                    <p>Chưa có workflow nào được lưu</p>
                    <p className="workflows-empty-hint">
                        Tạo workflow mới hoặc import từ file JSON
                    </p>
                </div>
            ) : (
                <div className="workflows-grid">
                    {workflows.map((workflow) => (
                        <div
                            key={workflow.id}
                            className="workflow-card"
                            onClick={() => handleLoad(workflow)}
                        >
                            <div className="workflow-card-header">
                                <div>
                                    <h3 className="workflow-card-title">{workflow.name}</h3>
                                    <p className="workflow-card-date">
                                        {formatDate(workflow.updatedAt)}
                                    </p>
                                </div>
                                <div className="workflow-card-actions">
                                    <button
                                        className="workflow-action-btn"
                                        onClick={(e) => handleExport(workflow, e)}
                                        title="Export"
                                    >
                                        <Download size={16} />
                                    </button>
                                    <button
                                        className="workflow-action-btn danger"
                                        onClick={(e) => handleDelete(workflow.id, e)}
                                        title="Xóa"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {workflow.thumbnail && (
                                <div className="workflow-card-preview">
                                    <img src={workflow.thumbnail} alt={workflow.name} />
                                </div>
                            )}

                            {workflow.description && (
                                <p className="workflow-card-description">
                                    {workflow.description}
                                </p>
                            )}

                            <div className="workflow-card-stats">
                                <div className="workflow-stat">
                                    <GitBranch size={14} />
                                    <span>{workflow.nodeCount} nodes</span>
                                </div>
                                <div className="workflow-stat">
                                    <ImageIcon size={14} />
                                    <span>{workflow.edgeCount} connections</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
