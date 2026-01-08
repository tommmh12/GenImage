import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Image as ImageIcon, Download, Heart } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData } from '@/store/useNodeStore'
import './BaseNode.css'

function OutputNode(props: NodeProps) {
    const { data: rawData } = props
    const data = rawData as NodeData
    const imagePreview = data.inputs?.image as string | null

    const handleDownload = () => {
        if (imagePreview) {
            const link = document.createElement('a')
            link.href = imagePreview
            link.download = `generated-${Date.now()}.png`
            link.click()
        }
    }

    return (
        <BaseNode
            {...props}
            icon={<ImageIcon size={16} />}
            color="var(--node-output)"
            handles={[
                { id: 'image', type: 'target', position: Position.Left, label: 'image' },
            ]}
        >
            <div className="node-image-preview" style={{ height: '180px' }}>
                {imagePreview ? (
                    <img src={imagePreview} alt="Output" />
                ) : (
                    <div className="node-image-placeholder">
                        <ImageIcon size={32} />
                        <span>Final output</span>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-xs)', marginTop: 'var(--space-sm)' }}>
                <button
                    className="btn btn-secondary"
                    style={{ flex: 1, fontSize: '0.75rem' }}
                    onClick={handleDownload}
                    disabled={!imagePreview}
                >
                    <Download size={14} />
                    Download
                </button>
                <button
                    className="btn btn-ghost btn-icon"
                    style={{ width: '32px', height: '32px' }}
                    title="Add to favorites"
                >
                    <Heart size={14} />
                </button>
            </div>
        </BaseNode>
    )
}

export default memo(OutputNode)
