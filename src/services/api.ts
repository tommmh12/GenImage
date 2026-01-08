// API Service để kết nối với backend AI models

export interface GenerateImageRequest {
    prompt: string
    negativePrompt?: string
    model: string
    width: number
    height: number
    steps: number
    cfgScale?: number
    seed?: number
}

export interface GenerateImageResponse {
    image: string // base64 or URL
    seed: number
    info: any
}

export interface Img2ImgRequest extends GenerateImageRequest {
    initImage: string
    strength: number
}

export interface UpscaleRequest {
    image: string
    scale: number
    model?: string
}

export interface InpaintRequest extends GenerateImageRequest {
    initImage: string
    maskImage: string
}

export interface ControlNetRequest extends GenerateImageRequest {
    controlImage: string
    controlType: 'canny' | 'depth' | 'pose' | 'normal' | 'scribble'
    controlWeight: number
}

class APIService {
    private baseURL: string

    constructor() {
        // TODO: Thay đổi URL này thành backend của bạn
        this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:7860'
    }

    // Text to Image
    async generateImage(request: GenerateImageRequest): Promise<GenerateImageResponse> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/txt2img`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: request.prompt,
                    negative_prompt: request.negativePrompt || '',
                    width: request.width,
                    height: request.height,
                    steps: request.steps,
                    cfg_scale: request.cfgScale || 7,
                    seed: request.seed || -1,
                    sampler_name: 'DPM++ 2M Karras',
                }),
            })

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }

            const data = await response.json()
            
            return {
                image: `data:image/png;base64,${data.images[0]}`,
                seed: data.info.seed,
                info: data.info,
            }
        } catch (error) {
            console.error('Generate image error:', error)
            throw error
        }
    }

    // Image to Image
    async img2img(request: Img2ImgRequest): Promise<GenerateImageResponse> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/img2img`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: request.prompt,
                    negative_prompt: request.negativePrompt || '',
                    init_images: [request.initImage],
                    width: request.width,
                    height: request.height,
                    steps: request.steps,
                    cfg_scale: request.cfgScale || 7,
                    denoising_strength: request.strength,
                    seed: request.seed || -1,
                }),
            })

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }

            const data = await response.json()
            
            return {
                image: `data:image/png;base64,${data.images[0]}`,
                seed: data.info.seed,
                info: data.info,
            }
        } catch (error) {
            console.error('Img2img error:', error)
            throw error
        }
    }

    // Upscale
    async upscale(request: UpscaleRequest): Promise<string> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/extra-single-image`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    image: request.image,
                    upscaling_resize: request.scale,
                    upscaler_1: request.model || 'R-ESRGAN 4x+',
                }),
            })

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }

            const data = await response.json()
            return `data:image/png;base64,${data.image}`
        } catch (error) {
            console.error('Upscale error:', error)
            throw error
        }
    }

    // Inpaint
    async inpaint(request: InpaintRequest): Promise<GenerateImageResponse> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/img2img`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: request.prompt,
                    negative_prompt: request.negativePrompt || '',
                    init_images: [request.initImage],
                    mask: request.maskImage,
                    width: request.width,
                    height: request.height,
                    steps: request.steps,
                    cfg_scale: request.cfgScale || 7,
                    inpainting_fill: 1,
                    inpaint_full_res: false,
                    seed: request.seed || -1,
                }),
            })

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }

            const data = await response.json()
            
            return {
                image: `data:image/png;base64,${data.images[0]}`,
                seed: data.info.seed,
                info: data.info,
            }
        } catch (error) {
            console.error('Inpaint error:', error)
            throw error
        }
    }

    // ControlNet
    async controlNet(request: ControlNetRequest): Promise<GenerateImageResponse> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/txt2img`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: request.prompt,
                    negative_prompt: request.negativePrompt || '',
                    width: request.width,
                    height: request.height,
                    steps: request.steps,
                    cfg_scale: request.cfgScale || 7,
                    seed: request.seed || -1,
                    alwayson_scripts: {
                        controlnet: {
                            args: [{
                                input_image: request.controlImage,
                                module: request.controlType,
                                model: `control_v11p_sd15_${request.controlType}`,
                                weight: request.controlWeight,
                            }]
                        }
                    }
                }),
            })

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }

            const data = await response.json()
            
            return {
                image: `data:image/png;base64,${data.images[0]}`,
                seed: data.info.seed,
                info: data.info,
            }
        } catch (error) {
            console.error('ControlNet error:', error)
            throw error
        }
    }

    // Get available models
    async getModels(): Promise<string[]> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/sd-models`)
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`)
            }
            const data = await response.json()
            return data.map((model: any) => model.title)
        } catch (error) {
            console.error('Get models error:', error)
            return []
        }
    }

    // Check if API is available
    async checkHealth(): Promise<boolean> {
        try {
            const response = await fetch(`${this.baseURL}/sdapi/v1/sd-models`)
            return response.ok
        } catch (error) {
            return false
        }
    }
}

export const apiService = new APIService()
