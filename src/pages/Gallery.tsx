import { useState } from 'react'
import { Download, Trash2, Search } from 'lucide-react'
import './Gallery.css'

interface GalleryImage {
    id: string
    url: string
    prompt: string
    timestamp: number
    workflow?: string
}

export default function Gallery() {
    const [images] = useState<GalleryImage[]>([
        // Mock data - trong thực tế sẽ load từ localStorage hoặc backend
    ])
    const [searchQuery, setSearchQuery] = useState('')

    const filteredImages = images.filter(img =>
        img.prompt.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleDownload = (image: GalleryImage) => {
        const a = document.createElement('a')
        a.href = image.url
        a.download = `image-${image.id}.png`
        a.click()
    }

    const handleDelete = (id: string) => {
        if (confirm('Bạn có chắc muốn xóa ảnh này?')) {
            // TODO: Implement delete
            console.log('Delete image:', id)
        }
    }

    return (
        <div className="gallery-container">
            <div className="gallery-header">
                <h1>Gallery</h1>
                <div className="gallery-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo prompt..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {filteredImages.length === 0 ? (
                <div className="gallery-empty">
                    <p>Chưa có ảnh nào được tạo</p>
                    <p className="gallery-empty-hint">
                        Hãy tạo workflow và generate ảnh để xem chúng ở đây
                    </p>
                </div>
            ) : (
                <div className="gallery-grid">
                    {filteredImages.map((image) => (
                        <div key={image.id} className="gallery-item">
                            <img src={image.url} alt={image.prompt} />
                            <div className="gallery-item-overlay">
                                <p className="gallery-item-prompt">{image.prompt}</p>
                                <div className="gallery-item-actions">
                                    <button
                                        className="gallery-action-btn"
                                        onClick={() => handleDownload(image)}
                                        title="Download"
                                    >
                                        <Download size={18} />
                                    </button>
                                    <button
                                        className="gallery-action-btn danger"
                                        onClick={() => handleDelete(image.id)}
                                        title="Xóa"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
