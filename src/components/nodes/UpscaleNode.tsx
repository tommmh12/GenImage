import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Maximize2, ImageIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

const scaleOptions = [
    { value: 2, label: '2x' },
    { value: 3, label: '3x' },
    { value: 4, label: '4x' },
]

function UpscaleNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleScaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateNode(id, {
            config: { ...data.config, scale: parseInt(e.target.value) },
        })
    }

    const config = data.config || {}
    const imagePreview = data.outputs?.image as string | null

    return (
        <BaseNode
            {...props}
            icon={<Maximize2 size={16} />}
            color="var(--node-transform)"
            handles={[
                { id: 'image', type: 'target', position: Position.Left, label: 'image' },
                { id: 'output', type: 'source', position: Position.Right, label: 'output' },
            ]}
        >
            <div className="node-row">
                <span className="node-label-small">Scale Factor</span>
            </div>
            <select
                className="node-select"
                value={(config.scale as number) || 2}
                onChange={handleScaleChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            >
                {scaleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>

            <div className="node-image-preview" style={{ height: '80px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="Upscaled" />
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

export default memo(UpscaleNode)
