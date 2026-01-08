import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Layers, ImageIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

const blendModes = [
    { value: 'normal', label: 'Normal' },
    { value: 'multiply', label: 'Multiply' },
    { value: 'screen', label: 'Screen' },
    { value: 'overlay', label: 'Overlay' },
    { value: 'difference', label: 'Difference' },
]

function MergeNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateNode(id, {
            config: { ...data.config, blendMode: e.target.value },
        })
    }

    const handleOpacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateNode(id, {
            config: { ...data.config, opacity: parseFloat(e.target.value) },
        })
    }

    const config = data.config || {}
    const imagePreview = data.outputs?.image as string | null

    return (
        <BaseNode
            {...props}
            icon={<Layers size={16} />}
            color="var(--node-transform)"
            handles={[
                { id: 'image1', type: 'target', position: Position.Left, label: 'image 1' },
                { id: 'image2', type: 'target', position: Position.Left, label: 'image 2' },
                { id: 'output', type: 'source', position: Position.Right, label: 'output' },
            ]}
        >
            <div className="node-row">
                <span className="node-label-small">Blend Mode</span>
            </div>
            <select
                className="node-select"
                value={(config.blendMode as string) || 'normal'}
                onChange={handleModeChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            >
                {blendModes.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                ))}
            </select>

            <div className="node-row">
                <span className="node-label-small">Opacity</span>
                <span className="node-value">{((config.opacity as number) || 1.0).toFixed(2)}</span>
            </div>
            <input
                type="range"
                className="node-slider"
                min="0"
                max="1"
                step="0.05"
                value={(config.opacity as number) || 1.0}
                onChange={handleOpacityChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            />

            <div className="node-image-preview" style={{ height: '80px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="Merged" />
                ) : (
                    <div className="node-image-placeholder">
                        <ImageIcon size={20} />
                        <span>Output</span>
                    </div>
                )}
            </div>
        </BaseNode>
    )
}

export default memo(MergeNode)
