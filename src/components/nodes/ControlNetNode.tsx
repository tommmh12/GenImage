import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { GitBranch, ImageIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

const controlTypes = [
    { value: 'canny', label: 'Canny Edge' },
    { value: 'depth', label: 'Depth Map' },
    { value: 'pose', label: 'OpenPose' },
    { value: 'normal', label: 'Normal Map' },
    { value: 'lineart', label: 'Line Art' },
]

function ControlNetNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateNode(id, {
            config: { ...data.config, controlType: e.target.value },
        })
    }

    const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateNode(id, {
            config: { ...data.config, weight: parseFloat(e.target.value) },
        })
    }

    const config = data.config || {}
    const imagePreview = data.outputs?.image as string | null

    return (
        <BaseNode
            {...props}
            icon={<GitBranch size={16} />}
            color="var(--node-generate)"
            handles={[
                { id: 'image', type: 'target', position: Position.Left, label: 'image' },
                { id: 'prompt', type: 'target', position: Position.Left, label: 'prompt' },
                { id: 'output', type: 'source', position: Position.Right, label: 'output' },
            ]}
        >
            <div className="node-row">
                <span className="node-label-small">Control Type</span>
            </div>
            <select
                className="node-select"
                value={(config.controlType as string) || 'canny'}
                onChange={handleTypeChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            >
                {controlTypes.map((ct) => (
                    <option key={ct.value} value={ct.value}>{ct.label}</option>
                ))}
            </select>

            <div className="node-row">
                <span className="node-label-small">Weight</span>
                <span className="node-value">{((config.weight as number) || 1.0).toFixed(2)}</span>
            </div>
            <input
                type="range"
                className="node-slider"
                min="0"
                max="2"
                step="0.1"
                value={(config.weight as number) || 1.0}
                onChange={handleWeightChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            />

            <div className="node-image-preview" style={{ height: '80px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="ControlNet" />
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

export default memo(ControlNetNode)
