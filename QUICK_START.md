# Quick Start Guide

## 🚀 Chạy ứng dụng trong 5 phút

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Chạy development server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại: **http://localhost:5173**

### Bước 3: Tạo workflow đầu tiên

1. **Mở trình duyệt** và truy cập http://localhost:5173
2. **Kéo nodes** từ sidebar bên trái vào canvas:
   - Kéo "Text Input" node
   - Kéo "Generate Image" node  
   - Kéo "Output" node

3. **Kết nối nodes**:
   - Kéo từ output handle (bên phải) của Text Input
   - Thả vào input handle (bên trái) của Generate Image
   - Tương tự, kết nối Generate Image với Output

4. **Nhập prompt**:
   - Click vào Text Input node
   - Nhập: "A beautiful sunset over mountains, digital art"

5. **Chạy workflow**:
   - Click nút "Chạy" trên toolbar
   - Xem nodes chạy lần lượt (màu vàng = đang chạy, xanh = thành công)
   - Kết quả sẽ hiển thị ở Output node

## 📝 Lưu ý quan trọng

### Mock Data Mode
Hiện tại ứng dụng đang chạy ở **mock mode** - sử dụng ảnh random từ picsum.photos thay vì AI thực.

Để sử dụng AI generation thực:
1. Setup backend (xem [SETUP_BACKEND.md](./SETUP_BACKEND.md))
2. Uncomment API calls trong `src/engine/WorkflowEngine.ts`

### Các tính năng có sẵn

✅ **Hoạt động ngay**:
- Drag & drop nodes
- Kết nối nodes
- Workflow execution với topological sort
- Save/Load workflows
- Real-time status tracking
- Node library với 9 node types

⏳ **Cần setup backend**:
- AI image generation thực
- Upscale
- Inpaint
- ControlNet

## 🎯 Workflow Examples

### Example 1: Basic Text to Image
```
[Text Input] → [Generate Image] → [Output]
```

1. Kéo 3 nodes vào canvas
2. Kết nối chúng
3. Nhập prompt vào Text Input
4. Click "Chạy"

### Example 2: Image Enhancement
```
[Image Upload] → [Upscale] → [Output]
```

1. Kéo Image Upload, Upscale, Output
2. Kết nối chúng
3. Upload ảnh
4. Click "Chạy"

### Example 3: Style Transfer
```
[Image Upload] ──┐
                 ├→ [Img2Img] → [Output]
[Text Input] ────┘
```

1. Kéo 4 nodes
2. Kết nối Image Upload và Text Input vào Img2Img
3. Kết nối Img2Img với Output
4. Upload ảnh và nhập prompt
5. Click "Chạy"

### Example 4: Multi-Generation Merge
```
[Text 1] → [Generate 1] ──┐
                           ├→ [Merge] → [Output]
[Text 2] → [Generate 2] ──┘
```

1. Kéo 6 nodes
2. Tạo 2 workflows song song
3. Merge 2 outputs
4. Click "Chạy"

## 🎨 Keyboard Shortcuts

- `Ctrl/Cmd + Enter`: Run workflow
- `Ctrl/Cmd + S`: Save workflow
- `Delete`: Delete selected nodes/edges
- `Space + Drag`: Pan canvas
- `Scroll`: Zoom in/out

## 🔧 Troubleshooting

### Port đã được sử dụng
```bash
# Thay đổi port trong vite.config.ts
export default defineConfig({
  server: {
    port: 3000  // Thay đổi port
  }
})
```

### Build errors
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install
```

### Workflow không chạy
- Kiểm tra console (F12) để xem errors
- Đảm bảo tất cả nodes đã được kết nối đúng
- Kiểm tra inputs của nodes có đầy đủ không

## 📚 Tài liệu thêm

- [README.md](./README.md) - Overview và features
- [SETUP_BACKEND.md](./SETUP_BACKEND.md) - Setup AI backend
- [FEATURES.md](./FEATURES.md) - Chi tiết tính năng
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Hướng dẫn contribute
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Technical details

## 🆘 Cần help?

1. Đọc documentation
2. Check [Issues](https://github.com/YOUR_REPO/issues)
3. Tạo issue mới với label `question`

## 🎉 Tiếp theo

Sau khi đã quen với basic workflow:

1. **Thử các node khác**: Upscale, Inpaint, ControlNet, Merge
2. **Tạo workflows phức tạp**: Kết hợp nhiều nodes
3. **Save workflows**: Lưu lại để dùng sau
4. **Setup backend**: Để sử dụng AI generation thực

Chúc bạn có trải nghiệm tuyệt vời! 🚀
