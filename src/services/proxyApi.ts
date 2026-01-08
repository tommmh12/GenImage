// Proxy API Service - Supports Gemini, Claude, and other models
// Compatible with OpenAI API format

export interface ProxyGenerateImageRequest {
    prompt: string
    negativePrompt?: string
    model?: string
    size?: '1024x1024' | '1280x720' | '720x1280' | '1216x896'
    width?: number
    height?: number
}

export interface ProxyGenerateImageResponse {
    image: string
    model: string
    size: string
}

export interface ProxyChatRequest {
    model: string
    messages: Array<{
        role: 'user' | 'assistant' | 'system'
        content: string
    }>
    temperature?: number
    max_tokens?: number
}

export interface ProxyChatResponse {
    content: string
    model: string
    usage?: {
        prompt_tokens: number
        completion_tokens: number
        total_tokens: number
    }
}

// Available models
export const PROXY_MODELS = {
    // Image Generation Models
    IMAGE: {
        GEMINI_PRO: 'gemini-3-pro-image',
        GEMINI_PRO_16_9: 'gemini-3-pro-image-16-9',
        GEMINI_PRO_4_3: 'gemini-3-pro-image-4-3',
    },
    // Text/Chat Models
    TEXT: {
        GEMINI_FLASH: 'gemini-3-flash',
        GEMINI_FLASH_LITE: 'gemini-2.5-flash-lite',
        GEMINI_PRO: 'gemini-2.5-pro',
        GEMINI_PRO_HIGH: 'gemini-3-pro-high',
        GEMINI_PRO_LOW: 'gemini-3-pro-low',
        CLAUDE_SONNET: 'claude-sonnet-4-5',
        CLAUDE_OPUS: 'claude-opus-4-5-thinking',
    }
}

class ProxyAPIService {
    private baseURL: string
    private apiKey: string

    constructor() {
        this.baseURL = import.meta.env.VITE_PROXY_API_URL || 'http://127.0.0.1:8045/v1'
        this.apiKey = import.meta.env.VITE_PROXY_API_KEY || 'sk-3dc4dfe17015438293c5471f6fb61eac'
    }

    // Generate Image using Gemini models
    async generateImage(request: ProxyGenerateImageRequest): Promise<ProxyGenerateImageResponse> {
        try {
            const model = request.model || PROXY_MODELS.IMAGE.GEMINI_PRO
            const size = request.size || '1024x1024'

            const response = await fetch(`${this.baseURL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`,
                },
                body: JSON.stringify({
                    model,
                    messages: [
                        {
                            role: 'user',
                            content: this.buildImagePrompt(request.prompt, request.negativePrompt)
                        }
                    ],
                    extra_body: {
                        size
                    }
                }),
            })

            if (!response.ok) {
                const error = await response.text()
                throw new Error(`Proxy API Error: ${response.statusText} - ${error}`)
            }

            const data = await response.json()
            const imageUrl = data.choices[0]?.message?.content

            if (!imageUrl) {
                throw new Error('No image URL in response')
            }

            return {
                image: imageUrl,
                model,
                size
            }
        } catch (error) {
            console.error('Generate image error:', error)
            throw error
        }
    }

    // Chat completion (for text-based operations)
    async chat(request: ProxyChatRequest): Promise<ProxyChatResponse> {
        try {
            const response = await fetch(`${this.baseURL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`,
                },
                body: JSON.stringify({
                    model: request.model,
                    messages: request.messages,
                    temperature: request.temperature || 0.7,
                    max_tokens: request.max_tokens || 1000,
                }),
            })

            if (!response.ok) {
                const error = await response.text()
                throw new Error(`Proxy API Error: ${response.statusText} - ${error}`)
            }

            const data = await response.json()

            return {
                content: data.choices[0]?.message?.content || '',
                model: data.model,
                usage: data.usage
            }
        } catch (error) {
            console.error('Chat error:', error)
            throw error
        }
    }

    // Image to Image (using chat with image description)
    async img2img(request: ProxyGenerateImageRequest & { sourceImage: string }): Promise<ProxyGenerateImageResponse> {
        try {
            const model = request.model || PROXY_MODELS.IMAGE.GEMINI_PRO
            const size = request.size || '1024x1024'

            // Use chat to describe the transformation
            const prompt = `Transform this image: ${request.prompt}. ${request.negativePrompt ? `Avoid: ${request.negativePrompt}` : ''}`

            const response = await fetch(`${this.baseURL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`,
                },
                body: JSON.stringify({
                    model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    extra_body: {
                        size,
                        reference_image: request.sourceImage
                    }
                }),
            })

            if (!response.ok) {
                const error = await response.text()
                throw new Error(`Proxy API Error: ${response.statusText} - ${error}`)
            }

            const data = await response.json()
            const imageUrl = data.choices[0]?.message?.content

            return {
                image: imageUrl || request.sourceImage,
                model,
                size
            }
        } catch (error) {
            console.error('Img2img error:', error)
            throw error
        }
    }

    // Enhance prompt using AI
    async enhancePrompt(prompt: string): Promise<string> {
        try {
            const response = await this.chat({
                model: PROXY_MODELS.TEXT.GEMINI_FLASH,
                messages: [
                    {
                        role: 'system',
                        content: 'You are a prompt enhancement AI. Enhance the user\'s image generation prompt to be more detailed and effective. Return only the enhanced prompt, no explanations.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.8,
                max_tokens: 200
            })

            return response.content
        } catch (error) {
            console.error('Enhance prompt error:', error)
            return prompt // Return original if enhancement fails
        }
    }

    // Generate variations of a prompt
    async generatePromptVariations(prompt: string, count: number = 3): Promise<string[]> {
        try {
            const response = await this.chat({
                model: PROXY_MODELS.TEXT.GEMINI_FLASH,
                messages: [
                    {
                        role: 'system',
                        content: `Generate ${count} creative variations of the image generation prompt. Return only the prompts, one per line, no numbering or explanations.`
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.9,
                max_tokens: 500
            })

            return response.content.split('\n').filter(line => line.trim()).slice(0, count)
        } catch (error) {
            console.error('Generate variations error:', error)
            return [prompt]
        }
    }

    // Analyze image and generate description
    async analyzeImage(imageUrl: string): Promise<string> {
        try {
            const response = await this.chat({
                model: PROXY_MODELS.TEXT.GEMINI_PRO,
                messages: [
                    {
                        role: 'user',
                        content: `Analyze this image and provide a detailed description that could be used as a prompt for image generation: ${imageUrl}`
                    }
                ],
                temperature: 0.7,
                max_tokens: 300
            })

            return response.content
        } catch (error) {
            console.error('Analyze image error:', error)
            return 'Unable to analyze image'
        }
    }

    // Check if API is available
    async checkHealth(): Promise<boolean> {
        try {
            const response = await fetch(`${this.baseURL}/models`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                }
            })
            return response.ok
        } catch (error) {
            console.error('Health check error:', error)
            return false
        }
    }

    // Get available models
    async getModels(): Promise<string[]> {
        try {
            const response = await fetch(`${this.baseURL}/models`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                }
            })

            if (!response.ok) {
                return Object.values(PROXY_MODELS.IMAGE).concat(Object.values(PROXY_MODELS.TEXT))
            }

            const data = await response.json()
            return data.data?.map((model: any) => model.id) || []
        } catch (error) {
            console.error('Get models error:', error)
            return Object.values(PROXY_MODELS.IMAGE).concat(Object.values(PROXY_MODELS.TEXT))
        }
    }

    // Helper: Build image prompt with negative prompt
    private buildImagePrompt(prompt: string, negativePrompt?: string): string {
        let fullPrompt = prompt

        if (negativePrompt) {
            fullPrompt += `\n\nAvoid: ${negativePrompt}`
        }

        return fullPrompt
    }

    // Helper: Convert size string to width/height
    getSizeFromString(size: string): { width: number; height: number } {
        const [width, height] = size.split('x').map(Number)
        return { width, height }
    }

    // Helper: Get size string from width/height
    getSizeString(width: number, height: number): '1024x1024' | '1280x720' | '720x1280' | '1216x896' {
        const sizeStr = `${width}x${height}`
        const validSizes = ['1024x1024', '1280x720', '720x1280', '1216x896']

        if (validSizes.includes(sizeStr)) {
            return sizeStr as any
        }

        // Default to 1024x1024 if size not supported
        return '1024x1024'
    }
}

export const proxyApiService = new ProxyAPIService()
