import { nodeTypeInfos } from '@/components/nodes'
import {
    Eraser,
    GitBranch,
    Image,
    Layers,
    Maximize2,
    RefreshCw,
    Sparkles,
    Type,
    Upload
} from 'lucide-react'
import './NodeLibrary.css'

const iconMap: Record<string, React.ReactNode> = {
    Type: <Type size={16} />,
    Upload: <Upload size={16} />,
    Sparkles: <Sparkles size={16} />,
    RefreshCw: <RefreshCw size={16} />,
    Maximize2: <Maximize2 size={16} />,
    Eraser: <Eraser size={16} />,
    GitBranch: <GitBranch size={16} />,
    Layers: <Layers size={16} />,
    Image: <Image size={16} />,
    Wand2: <Sparkles size={16} />,
}

const categoryLabels: Record<string, string> = {
    input: '📥 Input',
    generation: '✨ Generation',
    transform: '🔄 Transform',
    output: '📤 Output',
}

export default function NodeLibrary() {
    const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType)
        event.dataTransfer.setData('application/reactflow-label', label)
        event.dataTransfer.effectAllowed = 'move'
    }

    // Group nodes by category
    const groupedNodes = nodeTypeInfos.reduce((acc, node) => {
        if (!acc[node.category]) {
            acc[node.category] = []
        }
        acc[node.category].push(node)
        return acc
    }, {} as Record<string, typeof nodeTypeInfos>)

    return (
        <aside className="node-library">
            <div className="library-header">
                <h3>Node Library</h3>
                <p className="library-hint">Drag nodes to canvas</p>
            </div>

            <div className="library-content">
                {Object.entries(groupedNodes).map(([category, nodes]) => (
                    <div key={category} className="node-category">
                        <h4 className="category-title">{categoryLabels[category]}</h4>
                        <div className="category-nodes">
                            {nodes.map((node) => (
                                <div
                                    key={node.type}
                                    className="library-node"
                                    draggable
                                    onDragStart={(e) => onDragStart(e, node.type, node.label)}
                                    style={{ '--node-color': node.color } as React.CSSProperties}
                                >
                                    <div className="library-node-icon">
                                        {iconMap[node.icon]}
                                    </div>
                                    <div className="library-node-info">
                                        <span className="library-node-label">{node.label}</span>
                                        <span className="library-node-desc">{node.description}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    )
}
