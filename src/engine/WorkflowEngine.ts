import { AppEdge, AppNode } from '@/store/useNodeStore'

export interface ExecutionContext {
    nodeId: string
    inputs: Record<string, any>
    outputs: Record<string, any>
    config: Record<string, any>
}

export interface ExecutionResult {
    success: boolean
    outputs: Record<string, any>
    error?: string
}

export class WorkflowEngine {
    private nodes: Map<string, AppNode> = new Map()
    private edges: AppEdge[] = []
    private executionOrder: string[] = []
    private nodeOutputs: Map<string, Record<string, any>> = new Map()

    constructor(nodes: AppNode[], edges: AppEdge[]) {
        nodes.forEach(node => this.nodes.set(node.id, node))
        this.edges = edges
        this.executionOrder = this.topologicalSort()
    }

    // Sắp xếp thứ tự thực thi nodes theo dependency graph
    private topologicalSort(): string[] {
        const inDegree = new Map<string, number>()
        const adjList = new Map<string, string[]>()

        // Khởi tạo
        this.nodes.forEach((_, nodeId) => {
            inDegree.set(nodeId, 0)
            adjList.set(nodeId, [])
        })

        // Xây dựng graph
        this.edges.forEach(edge => {
            const from = edge.source
            const to = edge.target
            adjList.get(from)?.push(to)
            inDegree.set(to, (inDegree.get(to) || 0) + 1)
        })

        // Topological sort (Kahn's algorithm)
        const queue: string[] = []
        const result: string[] = []

        inDegree.forEach((degree, nodeId) => {
            if (degree === 0) queue.push(nodeId)
        })

        while (queue.length > 0) {
            const current = queue.shift()!
            result.push(current)

            adjList.get(current)?.forEach(neighbor => {
                const newDegree = (inDegree.get(neighbor) || 0) - 1
                inDegree.set(neighbor, newDegree)
                if (newDegree === 0) queue.push(neighbor)
            })
        }

        return result
    }

    // Lấy inputs cho một node từ các nodes trước đó
    private getNodeInputs(nodeId: string): Record<string, any> {
        const inputs: Record<string, any> = {}

        // Tìm tất cả edges đi vào node này
        const incomingEdges = this.edges.filter(edge => edge.target === nodeId)

        incomingEdges.forEach(edge => {
            const sourceOutputs = this.nodeOutputs.get(edge.source)

            if (sourceOutputs && edge.sourceHandle) {
                // Lấy data từ output handle của source node
                const outputValue = sourceOutputs[edge.sourceHandle]

                // Gán vào input handle của target node
                if (edge.targetHandle) {
                    inputs[edge.targetHandle] = outputValue
                }
            }
        })

        return inputs
    }

    // Thực thi một node
    private async executeNode(
        nodeId: string,
        onProgress?: (nodeId: string, status: 'running' | 'success' | 'error', data?: any) => void
    ): Promise<ExecutionResult> {
        const node = this.nodes.get(nodeId)
        if (!node) {
            return { success: false, outputs: {}, error: 'Node not found' }
        }

        try {
            onProgress?.(nodeId, 'running')

            // Lấy inputs từ các nodes trước
            const inputs = this.getNodeInputs(nodeId)
            const config = node.data.config || {}

            // Thực thi node dựa trên type
            const result = await this.executeNodeByType(node.data.type, inputs, config)

            // Lưu outputs
            this.nodeOutputs.set(nodeId, result.outputs)

            onProgress?.(nodeId, 'success', result.outputs)
            return result

        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : 'Unknown error'
            onProgress?.(nodeId, 'error', { error: errorMsg })
            return { success: false, outputs: {}, error: errorMsg }
        }
    }

    // Thực thi node theo type
    private async executeNodeByType(
        type: string,
        inputs: Record<string, any>,
        config: Record<string, any>
    ): Promise<ExecutionResult> {
        switch (type) {
            case 'textInput':
                return this.executeTextInput(config)

            case 'promptEnhancer':
                return this.executePromptEnhancer(inputs, config)

            case 'imageUpload':
                return this.executeImageUpload(config)

            case 'generateImage':
                return this.executeGenerateImage(inputs, config)

            case 'img2img':
                return this.executeImg2Img(inputs, config)

            case 'upscale':
                return this.executeUpscale(inputs, config)

            case 'inpaint':
                return this.executeInpaint(inputs, config)

            case 'controlnet':
                return this.executeControlNet(inputs, config)

            case 'merge':
                return this.executeMerge(inputs, config)

            case 'output':
                return this.executeOutput(inputs)

            default:
                throw new Error(`Unknown node type: ${type}`)
        }
    }

    // === Node Executors ===

    private async executeTextInput(config: Record<string, any>): Promise<ExecutionResult> {
        return {
            success: true,
            outputs: {
                text: config.text || ''
            }
        }
    }

    private async executePromptEnhancer(
        inputs: Record<string, any>,
        config: Record<string, any>
    ): Promise<ExecutionResult> {
        const inputText = inputs.text || config.prompt || ''

        if (!inputText) {
            return {
                success: true,
                outputs: { text: '' }
            }
        }

        try {
            const { proxyApiService } = await import('@/services/proxyApi')
            const enhanced = await proxyApiService.enhancePrompt(inputText)

            return {
                success: true,
                outputs: { text: enhanced }
            }
        } catch (error) {
            console.error('Prompt enhancer failed:', error)
            return {
                success: true,
                outputs: { text: inputText } // Return original on failure
            }
        }
    }

    private async executeImageUpload(config: Record<string, any>): Promise<ExecutionResult> {
        return {
            success: true,
            outputs: {
                image: config.imageData || null
            }
        }
    }

    private async executeGenerateImage(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const prompt = inputs.prompt || _config.prompt || ''

        if (!prompt) {
            throw new Error('Prompt is required')
        }

        try {
            // Use Proxy API (Gemini models)
            const { proxyApiService } = await import('@/services/proxyApi')

            const size = this.getSizeString(
                _config.width || 1024,
                _config.height || 1024
            )

            const result = await proxyApiService.generateImage({
                prompt,
                negativePrompt: _config.negativePrompt as string,
                model: _config.model || 'gemini-3-pro-image',
                size
            })

            return {
                success: true,
                outputs: { image: result.image }
            }
        } catch (error) {
            console.error('Generate image failed, using mock:', error)

            // Fallback to mock data
            await this.delay(2000)
            return {
                success: true,
                outputs: {
                    image: `https://picsum.photos/seed/${Date.now()}/512/512`
                }
            }
        }
    }

    private async executeImg2Img(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const sourceImage = inputs.image

        if (!sourceImage) {
            throw new Error('Source image is required')
        }

        try {
            // Use Proxy API
            const { proxyApiService } = await import('@/services/proxyApi')

            const prompt = inputs.prompt || _config.prompt || ''
            const size = this.getSizeString(
                _config.width || 1024,
                _config.height || 1024
            )

            const result = await proxyApiService.img2img({
                prompt,
                negativePrompt: _config.negativePrompt as string,
                model: _config.model || 'gemini-3-pro-image',
                size,
                sourceImage
            })

            return {
                success: true,
                outputs: { image: result.image }
            }
        } catch (error) {
            console.error('Img2Img failed, using mock:', error)

            // Fallback to mock
            await this.delay(2000)
            return {
                success: true,
                outputs: {
                    image: `https://picsum.photos/seed/${Date.now()}/512/512`
                }
            }
        }
    }

    private async executeUpscale(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const sourceImage = inputs.image

        if (!sourceImage) {
            throw new Error('Source image is required')
        }

        await this.delay(1500)

        return {
            success: true,
            outputs: {
                image: sourceImage // Mock: return same image
            }
        }
    }

    private async executeInpaint(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const sourceImage = inputs.image

        if (!sourceImage) {
            throw new Error('Source image is required')
        }

        await this.delay(2000)

        return {
            success: true,
            outputs: {
                image: `https://picsum.photos/seed/${Date.now()}/512/512`
            }
        }
    }

    private async executeControlNet(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const controlImage = inputs.controlImage

        if (!controlImage) {
            throw new Error('Control image is required')
        }

        await this.delay(2500)

        return {
            success: true,
            outputs: {
                image: `https://picsum.photos/seed/${Date.now()}/512/512`
            }
        }
    }

    private async executeMerge(
        inputs: Record<string, any>,
        _config: Record<string, any>
    ): Promise<ExecutionResult> {
        const image1 = inputs.image1
        const image2 = inputs.image2

        if (!image1 || !image2) {
            throw new Error('Two images are required for merge')
        }

        await this.delay(1000)

        return {
            success: true,
            outputs: {
                image: image1 // Mock: return first image
            }
        }
    }

    private async executeOutput(inputs: Record<string, any>): Promise<ExecutionResult> {
        return {
            success: true,
            outputs: {
                result: inputs.image || inputs.text || null
            }
        }
    }

    // Utility
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms))
    }

    // Helper: Get size string for Proxy API
    private getSizeString(width: number, height: number): '1024x1024' | '1280x720' | '720x1280' | '1216x896' {
        const sizeStr = `${width}x${height}`
        const validSizes = ['1024x1024', '1280x720', '720x1280', '1216x896']

        if (validSizes.includes(sizeStr)) {
            return sizeStr as any
        }

        // Map common sizes to supported sizes
        if (width === height) {
            return '1024x1024' // Square
        } else if (width > height) {
            return width / height > 1.5 ? '1280x720' : '1216x896' // Landscape
        } else {
            return '720x1280' // Portrait
        }
    }

    // Thực thi toàn bộ workflow
    async execute(
        onProgress?: (nodeId: string, status: 'running' | 'success' | 'error', data?: any) => void
    ): Promise<boolean> {
        this.nodeOutputs.clear()

        for (const nodeId of this.executionOrder) {
            const result = await this.executeNode(nodeId, onProgress)

            if (!result.success) {
                console.error(`Node ${nodeId} failed:`, result.error)
                return false
            }
        }

        return true
    }

    // Lấy kết quả cuối cùng
    getResults(): Map<string, Record<string, any>> {
        return this.nodeOutputs
    }
}
