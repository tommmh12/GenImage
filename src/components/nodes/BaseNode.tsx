import { NodeData } from '@/store/useNodeStore'
import { Handle, NodeProps, Position } from '@xyflow/react'
import { motion } from 'framer-motion'
import { memo, ReactNode } from 'react'
import './BaseNode.css'

interface HandleConfig {
    id: string
    type: 'source' | 'target'
    position: Position
    label?: string
}

interface BaseNodeProps extends NodeProps {
    icon: ReactNode
    color: string
    handles: HandleConfig[]
    children: ReactNode
}

function BaseNode({ data, selected, icon, color, handles, children }: BaseNodeProps) {
    const nodeData = data as NodeData
    const statusColors = {
        idle: 'transparent',
        running: 'var(--color-warning)',
        success: 'var(--color-success)',
        error: 'var(--color-error)',
    }

    return (
        <motion.div
            className={`base-node ${selected ? 'selected' : ''}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
                '--node-color': color,
                '--status-color': statusColors[nodeData.status || 'idle'],
            } as React.CSSProperties}
        >
            {/* Status indicator */}
            {nodeData.status === 'running' && (
                <div className="node-status-ring" />
            )}

            {/* Header */}
            <div className="node-header">
                <div className="node-icon">{icon}</div>
                <span className="node-label">{nodeData.label}</span>
                {nodeData.status === 'success' && (
                    <div className="status-badge success">✓</div>
                )}
                {nodeData.status === 'error' && (
                    <div className="status-badge error">✗</div>
                )}
            </div>

            {/* Content */}
            <div className="node-content">
                {children}
            </div>

            {/* Handles */}
            {handles.map((handle) => (
                <Handle
                    key={handle.id}
                    type={handle.type}
                    position={handle.position}
                    id={handle.id}
                    className={`node-handle ${handle.type}`}
                />
            ))}

            {/* Handle Labels - rendered separately to avoid React Flow issues */}
            {handles.map((handle) => handle.label && (
                <span
                    key={`label-${handle.id}`}
                    className={`handle-label ${handle.position === Position.Left ? 'left' : 'right'}`}
                >
                    {handle.label}
                </span>
            ))}
        </motion.div>
    )
}

export default memo(BaseNode)
