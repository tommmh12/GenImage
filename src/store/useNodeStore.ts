import { create } from 'zustand'
import {
    Node,
    Edge,
    Connection,
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    NodeChange,
    EdgeChange,
} from '@xyflow/react'

export type NodeData = {
    label: string
    type: string
    inputs?: Record<string, unknown>
    outputs?: Record<string, unknown>
    config?: Record<string, unknown>
    status?: 'idle' | 'running' | 'success' | 'error'
    error?: string
}

export type AppNode = Node<NodeData>
export type AppEdge = Edge

// Helper type for node props
export type NodePropsData = NodeData

interface NodeState {
    nodes: AppNode[]
    edges: AppEdge[]
    isRunning: boolean
    selectedNode: string | null

    // Actions
    setNodes: (nodes: AppNode[]) => void
    setEdges: (edges: AppEdge[]) => void
    onNodesChange: (changes: NodeChange<AppNode>[]) => void
    onEdgesChange: (changes: EdgeChange[]) => void
    onConnect: (connection: Connection) => void
    addNode: (node: AppNode) => void
    updateNode: (nodeId: string, data: Partial<NodeData>) => void
    deleteNode: (nodeId: string) => void
    selectNode: (nodeId: string | null) => void
    runWorkflow: () => Promise<void>
    clearWorkflow: () => void
}

// Initial nodes for demo
const initialNodes: AppNode[] = [
    {
        id: 'text-1',
        type: 'textInput',
        position: { x: 100, y: 200 },
        data: {
            label: 'Prompt',
            type: 'textInput',
            inputs: {},
            outputs: { text: '' },
            config: { text: 'A beautiful sunset over mountains, digital art, highly detailed' }
        },
    },
    {
        id: 'generate-1',
        type: 'generateImage',
        position: { x: 450, y: 180 },
        data: {
            label: 'Generate Image',
            type: 'generateImage',
            inputs: { prompt: '' },
            outputs: { image: null },
            config: {
                model: 'stable-diffusion-xl',
                width: 1024,
                height: 1024,
                steps: 30
            }
        },
    },
    {
        id: 'output-1',
        type: 'output',
        position: { x: 800, y: 200 },
        data: {
            label: 'Output',
            type: 'output',
            inputs: { image: null },
            outputs: {}
        },
    },
]

const initialEdges: AppEdge[] = [
    { id: 'e1-2', source: 'text-1', target: 'generate-1', sourceHandle: 'text', targetHandle: 'prompt' },
    { id: 'e2-3', source: 'generate-1', target: 'output-1', sourceHandle: 'image', targetHandle: 'image' },
]

export const useNodeStore = create<NodeState>((set, get) => ({
    nodes: initialNodes,
    edges: initialEdges,
    isRunning: false,
    selectedNode: null,

    setNodes: (nodes) => set({ nodes }),
    setEdges: (edges) => set({ edges }),

    onNodesChange: (changes) => {
        set({
            nodes: applyNodeChanges(changes, get().nodes),
        })
    },

    onEdgesChange: (changes) => {
        set({
            edges: applyEdgeChanges(changes, get().edges),
        })
    },

    onConnect: (connection) => {
        set({
            edges: addEdge(connection, get().edges),
        })
    },

    addNode: (node) => {
        set({
            nodes: [...get().nodes, node],
        })
    },

    updateNode: (nodeId, data) => {
        set({
            nodes: get().nodes.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...data } }
                    : node
            ),
        })
    },

    deleteNode: (nodeId) => {
        set({
            nodes: get().nodes.filter((node) => node.id !== nodeId),
            edges: get().edges.filter(
                (edge) => edge.source !== nodeId && edge.target !== nodeId
            ),
        })
    },

    selectNode: (nodeId) => set({ selectedNode: nodeId }),

    runWorkflow: async () => {
        set({ isRunning: true })

        const { nodes, edges, updateNode } = get()

        // Reset all node statuses
        nodes.forEach((node) => {
            updateNode(node.id, { status: 'idle' })
        })

        try {
            // Import WorkflowEngine dynamically
            const { WorkflowEngine } = await import('@/engine/WorkflowEngine')
            
            // Tạo workflow engine
            const engine = new WorkflowEngine(nodes, edges)

            // Thực thi workflow với progress callback
            const success = await engine.execute((nodeId, status, data) => {
                updateNode(nodeId, { 
                    status,
                    outputs: data || {},
                    error: status === 'error' ? data?.error : undefined
                })
            })

            if (success) {
                // Lấy kết quả và cập nhật nodes
                const results = engine.getResults()
                results.forEach((outputs, nodeId) => {
                    updateNode(nodeId, { outputs })
                })
            }

        } catch (error) {
            console.error('Workflow error:', error)
            // Mark all running nodes as error
            nodes.forEach((node) => {
                if (node.data.status === 'running') {
                    updateNode(node.id, { 
                        status: 'error',
                        error: error instanceof Error ? error.message : 'Unknown error'
                    })
                }
            })
        } finally {
            set({ isRunning: false })
        }
    },

    clearWorkflow: () => {
        set({
            nodes: [],
            edges: [],
            selectedNode: null,
        })
    },
}))
