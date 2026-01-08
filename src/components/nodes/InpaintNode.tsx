import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Eraser, ImageIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

function InpaintNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleStrengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateNode(id, {
            config: { ...data.config, strength: parseFloat(e.target.value) },
        })
    }

    const config = data.config || {}
    const imagePreview = data.outputs?.image as string | null

    return (
        <BaseNode
            {...props}
            icon={<Eraser size={16} />}
            color="var(--node-transform)"
            handles={[
                { id: 'image', type: 'target', position: Position.Left, label: 'image' },
                { id: 'mask', type: 'target', position: Position.Left, label: 'mask' },
                { id: 'prompt', type: 'target', position: Position.Left, label: 'prompt' },
                { id: 'output', type: 'source', position: Position.Right, label: 'output' },
            ]}
        >
            <div className="node-row">
                <span className="node-label-small">Inpaint Strength</span>
                <span className="node-value">{((config.strength as number) || 1.0).toFixed(2)}</span>
            </div>
            <input
                type="range"
                className="node-slider"
                min="0"
                max="1"
                step="0.05"
                value={(config.strength as number) || 1.0}
                onChange={handleStrengthChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            />

            <div className="node-image-preview" style={{ height: '80px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="Inpainted" />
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

export default memo(InpaintNode)
