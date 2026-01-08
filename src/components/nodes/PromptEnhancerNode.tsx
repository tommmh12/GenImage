import { NodeData, useNodeStore } from '@/store/useNodeStore'
import { NodeProps, Position } from '@xyflow/react'
import { Sparkles, Wand2 } from 'lucide-react'
import { memo, useState } from 'react'
import BaseNode from './BaseNode'
import './BaseNode.css'

function PromptEnhancerNode(props: NodeProps) {
    const { id, data: rawData } = props
    const data = rawData as NodeData
    const updateNode = useNodeStore((state) => state.updateNode)
    const [isEnhancing, setIsEnhancing] = useState(false)

    const handleEnhance = async () => {
        const inputPrompt = data.inputs?.text as string || data.config?.prompt as string || ''

        if (!inputPrompt) {
            return
        }

        setIsEnhancing(true)

        try {
            const { proxyApiService } = await import('@/services/proxyApi')
            const enhanced = await proxyApiService.enhancePrompt(inputPrompt)

            updateNode(id, {
                config: { ...data.config, enhancedPrompt: enhanced },
                outputs: { text: enhanced }
            })
        } catch (error) {
            console.error('Enhance failed:', error)
        } finally {
            setIsEnhancing(false)
        }
    }

    const enhancedPrompt = data.config?.enhancedPrompt as string || ''

    return (
        <BaseNode
            {...props}
            icon={<Wand2 size={16} />}
            color="var(--node-text)"
            handles={[
                { id: 'text', type: 'target', position: Position.Left, label: 'prompt' },
                { id: 'enhanced', type: 'source', position: Position.Right, label: 'enhanced' },
            ]}
        >
            <button
                className="node-button"
                onClick={handleEnhance}
                disabled={isEnhancing}
                style={{
                    width: '100%',
                    padding: 'var(--space-sm)',
                    background: 'var(--color-accent)',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    color: 'white',
                    cursor: isEnhancing ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--space-xs)',
                    marginBottom: 'var(--space-sm)',
                    opacity: isEnhancing ? 0.6 : 1
                }}
            >
                <Sparkles size={14} />
                {isEnhancing ? 'Enhancing...' : 'Enhance Prompt'}
            </button>

            {enhancedPrompt && (
                <div
                    style={{
                        padding: 'var(--space-sm)',
                        background: 'var(--color-bg-tertiary)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '12px',
                        lineHeight: '1.4',
                        maxHeight: '100px',
                        overflow: 'auto'
                    }}
                >
                    {enhancedPrompt}
                </div>
            )}
        </BaseNode>
    )
}

export default memo(PromptEnhancerNode)
