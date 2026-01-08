import { useLocation } from 'react-router-dom'
import { Play, Save, Upload, Download, Undo, Redo } from 'lucide-react'
import { useNodeStore } from '@/store/useNodeStore'
import './Header.css'

const pageTitles: Record<string, string> = {
    '/editor': 'Node Editor',
    '/gallery': 'Gallery',
    '/workflows': 'My Workflows',
}

export default function Header() {
    const location = useLocation()
    const { runWorkflow, isRunning } = useNodeStore()
    const pageTitle = pageTitles[location.pathname] || 'GenImage'
    const isEditor = location.pathname === '/editor'

    return (
        <header className="header">
            <div className="header-left">
                <h1 className="page-title">{pageTitle}</h1>
            </div>

            {isEditor && (
                <div className="header-actions">
                    <div className="action-group">
                        <button className="btn btn-ghost btn-icon" title="Undo">
                            <Undo size={18} />
                        </button>
                        <button className="btn btn-ghost btn-icon" title="Redo">
                            <Redo size={18} />
                        </button>
                    </div>

                    <div className="action-divider" />

                    <div className="action-group">
                        <button className="btn btn-secondary">
                            <Upload size={16} />
                            Import
                        </button>
                        <button className="btn btn-secondary">
                            <Download size={16} />
                            Export
                        </button>
                        <button className="btn btn-secondary">
                            <Save size={16} />
                            Save
                        </button>
                    </div>

                    <div className="action-divider" />

                    <button
                        className="btn btn-primary run-btn"
                        onClick={runWorkflow}
                        disabled={isRunning}
                    >
                        {isRunning ? (
                            <>
                                <span className="spinner" />
                                Running...
                            </>
                        ) : (
                            <>
                                <Play size={16} />
                                Run Workflow
                            </>
                        )}
                    </button>
                </div>
            )}
        </header>
    )
}
