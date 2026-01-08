import { NodeTypes } from '@xyflow/react'
import ControlNetNode from './ControlNetNode'
import GenerateImageNode from './GenerateImageNode'
import ImageUploadNode from './ImageUploadNode'
import Img2ImgNode from './Img2ImgNode'
import InpaintNode from './InpaintNode'
import MergeNode from './MergeNode'
import OutputNode from './OutputNode'
import PromptEnhancerNode from './PromptEnhancerNode'
import TextInputNode from './TextInputNode'
import UpscaleNode from './UpscaleNode'

export const nodeTypes: NodeTypes = {
    textInput: TextInputNode,
    imageUpload: ImageUploadNode,
    generateImage: GenerateImageNode,
    img2img: Img2ImgNode,
    upscale: UpscaleNode,
    inpaint: InpaintNode,
    controlnet: ControlNetNode,
    merge: MergeNode,
    output: OutputNode,
    promptEnhancer: PromptEnhancerNode,
}

export interface NodeTypeInfo {
    type: string
    label: string
    description: string
    category: 'input' | 'generation' | 'transform' | 'output'
    color: string
    icon: string
}

export const nodeTypeInfos: NodeTypeInfo[] = [
    {
        type: 'textInput',
        label: 'Text Input',
        description: 'Enter a text prompt',
        category: 'input',
        color: 'var(--node-text)',
        icon: 'Type',
    },
    {
        type: 'promptEnhancer',
        label: 'Prompt Enhancer',
        description: 'Enhance prompt with AI',
        category: 'input',
        color: 'var(--node-text)',
        icon: 'Wand2',
    },
    {
        type: 'imageUpload',
        label: 'Image Upload',
        description: 'Upload an image file',
        category: 'input',
        color: 'var(--node-image)',
        icon: 'Upload',
    },
    {
        type: 'generateImage',
        label: 'Generate Image',
        description: 'Generate image from prompt (Gemini/SD)',
        category: 'generation',
        color: 'var(--node-generate)',
        icon: 'Sparkles',
    },
    {
        type: 'img2img',
        label: 'Image to Image',
        description: 'Transform image with prompt',
        category: 'generation',
        color: 'var(--node-generate)',
        icon: 'RefreshCw',
    },
    {
        type: 'upscale',
        label: 'Upscale',
        description: 'Increase image resolution',
        category: 'transform',
        color: 'var(--node-transform)',
        icon: 'Maximize2',
    },
    {
        type: 'inpaint',
        label: 'Inpaint',
        description: 'Edit specific areas of an image',
        category: 'transform',
        color: 'var(--node-transform)',
        icon: 'Eraser',
    },
    {
        type: 'controlnet',
        label: 'ControlNet',
        description: 'Guide generation with pose/depth/edge',
        category: 'generation',
        color: 'var(--node-generate)',
        icon: 'GitBranch',
    },
    {
        type: 'merge',
        label: 'Merge/Blend',
        description: 'Combine multiple images',
        category: 'transform',
        color: 'var(--node-transform)',
        icon: 'Layers',
    },
    {
        type: 'output',
        label: 'Output',
        description: 'Preview and save result',
        category: 'output',
        color: 'var(--node-output)',
        icon: 'Image',
    },
]
