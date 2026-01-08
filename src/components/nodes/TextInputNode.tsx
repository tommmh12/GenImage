import { memo } from 'react'
import { NodeProps, Position } from '@xyflow/react'
import { Type } from 'lucide-react'
import BaseNode from './BaseNode'
import { NodeData, useNodeStore } from '@/store/useNodeStore'
import './BaseNode.css'

function TextInputNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        updateNode(id, {
            config: { ...data.config, text: e.target.value },
            outputs: { text: e.target.value },
        })
    }

    return (
        <BaseNode
            {...props}
            icon={<Type size={16} />}
            color="var(--node-text)"
            handles={[
                { id: 'text', type: 'source', position: Position.Right, label: 'text' },
            ]}
        >
            <textarea
                className="node-input"
                placeholder="Enter your prompt here..."
                value={(data.config?.text as string) || ''}
                onChange={handleChange}
            />
        </BaseNode>
    )
}

export default memo(TextInputNode)
