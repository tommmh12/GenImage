import { useCallback } from 'react'
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { useNodeStore } from '@/store/useNodeStore'
import { nodeTypes } from '@/components/nodes'
import NodeLibrary from '@/components/NodeEditor/NodeLibrary'
import Toolbar from '@/components/NodeEditor/Toolbar'
import './Editor.css'

export default function Editor() {
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode
    } = useNodeStore()

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
    }, [])

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault()

            const type = event.dataTransfer.getData('application/reactflow')
            const label = event.dataTransfer.getData('application/reactflow-label')

            if (!type) return

            const position = {
                x: event.clientX - 400,
                y: event.clientY - 100,
            }

            const newNode = {
                id: `${type}-${Date.now()}`,
                type,
                position,
                data: {
                    label,
                    type,
                    inputs: {},
                    outputs: {},
                    config: {},
                    status: 'idle' as const,
                },
            }

            addNode(newNode)
        },
        [addNode]
    )

    return (
        <div className="editor-container">
            <NodeLibrary />
            <Toolbar />
            <div className="editor-canvas">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onDragOver={onDragOver}
                    onDrop={onDrop}
                    nodeTypes={nodeTypes}
                    fitView
                    snapToGrid
                    snapGrid={[20, 20]}
                    defaultEdgeOptions={{
                        animated: true,
                        style: { strokeWidth: 2 },
                    }}
                >
                    <Background
                        variant={BackgroundVariant.Dots}
                        gap={20}
                        size={1}
                        color="rgba(255,255,255,0.05)"
                    />
                    <Controls />
                    <MiniMap
                        nodeColor={(node) => {
                            switch (node.type) {
                                case 'textInput': return 'var(--node-text)'
                                case 'imageUpload': return 'var(--node-image)'
                                case 'generateImage': return 'var(--node-generate)'
                                case 'img2img': return 'var(--node-generate)'
                                case 'upscale': return 'var(--node-transform)'
                                case 'inpaint': return 'var(--node-transform)'
                                case 'controlnet': return 'var(--node-generate)'
                                case 'merge': return 'var(--node-transform)'
                                case 'output': return 'var(--node-output)'
                                default: return 'var(--color-accent)'
                            }
                        }}
                        maskColor="rgba(0, 0, 0, 0.8)"
                        style={{ background: 'var(--color-bg-secondary)' }}
                    />
                </ReactFlow>
            </div>
        </div>
    )
}
