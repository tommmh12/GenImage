import { memo, useRef } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Upload, ImageIcon } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

function ImageUploadNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const imageData = event.target?.result as string
                updateNode(id, {
                    outputs: { image: imageData },
                    config: { ...data.config, fileName: file.name },
                })
            }
            reader.readAsDataURL(file)
        }
    }

    const imagePreview = data.outputs?.image as string | null

    return (
        <BaseNode
            {...props}
            icon={<Upload size={16} />}
            color="var(--node-image)"
            handles={[
                { id: 'image', type: 'source', position: Position.Right, label: 'image' },
            ]}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
            />
            <div
                className="node-image-preview"
                onClick={handleClick}
                style={{ cursor: 'pointer' }}
            >
                {imagePreview ? (
                    <img src={imagePreview} alt="Uploaded" />
                ) : (
                    <div className="node-image-placeholder">
                        <ImageIcon size={32} />
                        <span>Click to upload</span>
                    </div>
                )}
            </div>
        </BaseNode>
    )
}

export default memo(ImageUploadNode)
