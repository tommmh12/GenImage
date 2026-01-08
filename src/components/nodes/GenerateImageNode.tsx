import { NodeData, useNodeStore } from '@/store/useNodeStore'
import { NodeProps, Position } from '@xyflow/react'
import { ImageIcon, Sparkles } from 'lucide-react'
import { memo } from 'react'
import BaseNode from './BaseNode'
import './BaseNode.css'

const models = [
    { value: 'gemini-3-pro-image', label: 'Gemini 3 Pro (Recommended)' },
    { value: 'gemini-3-pro-image-16-9', label: 'Gemini 3 Pro (16:9)' },
    { value: 'gemini-3-pro-image-4-3', label: 'Gemini 3 Pro (4:3)' },
    { value: 'stable-diffusion-xl', label: 'Stable Diffusion XL' },
    { value: 'stable-diffusion-3', label: 'Stable Diffusion 3' },
    { value: 'dall-e-3', label: 'DALL-E 3' },
]

const sizes = [
    { value: '1024x1024', label: '1024x1024 (1:1)' },
    { value: '1280x720', label: '1280x720 (16:9)' },
    { value: '720x1280', label: '720x1280 (9:16)' },
    { value: '1216x896', label: '1216x896 (4:3)' },
]

function GenerateImageNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateNode(id, {
            config: { ...data.config, model: e.target.value },
        })
    }

    const handleStepsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateNode(id, {
            config: { ...data.config, steps: parseInt(e.target.value) },
        })
    }

    const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const [width, height] = e.target.value.split('x').map(Number)
        updateNode(id, {
            config: { ...data.config, width, height },
        })
    }

    const imagePreview = data.outputs?.image as string | null
    const config = data.config || {}
    const currentSize = `${config.width || 1024}x${config.height || 1024}`

    return (
        <BaseNode
            {...props}
            icon={<Sparkles size={16} />}
            color="var(--node-generate)"
            handles={[
                { id: 'prompt', type: 'target', position: Position.Left, label: 'prompt' },
                { id: 'image', type: 'source', position: Position.Right, label: 'image' },
            ]}
        >
            <div className="node-row">
                <span className="node-label-small">Model</span>
            </div>
            <select
                className="node-select"
                value={(config.model as string) || 'gemini-3-pro-image'}
                onChange={handleModelChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            >
                {models.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                ))}
            </select>

            <div className="node-row">
                <span className="node-label-small">Size</span>
            </div>
            <select
                className="node-select"
                value={currentSize}
                onChange={handleSizeChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            >
                {sizes.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                ))}
            </select>

            <div className="node-row">
                <span className="node-label-small">Steps</span>
                <span className="node-value">{String(config.steps || 30)}</span>
            </div>
            <input
                type="range"
                className="node-slider"
                min="10"
                max="50"
                value={(config.steps as number) || 30}
                onChange={handleStepsChange}
                style={{ marginBottom: 'var(--space-sm)' }}
            />

            <div className="node-image-preview" style={{ marginTop: 'var(--space-sm)', height: '120px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="Generated" />
                ) : (
                    <div className="node-image-placeholder">
                        <ImageIcon size={24} />
                        <span>Output preview</span>
                    </div>
                )}
            </div>
        </BaseNode>
    )
}

export default memo(GenerateImageNode)
