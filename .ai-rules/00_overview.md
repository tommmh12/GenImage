# 🤖 AI AGENTS SYNCHRONIZATION RULES

> **Mục đích**: Đồng bộ hóa nhiều AI Agents làm việc song song trên cùng dự án
> **Dự án**: GenImage - Node-based AI Image Generation Workflow Editor

---

## 📋 TỔNG QUAN

Dự án này được phát triển bởi **2 AI Agents song song**:
- **Frontend Specialist** - Phụ trách React/TypeScript UI
- **Backend Specialist** - Phụ trách Node.js/Express API

## 🎯 NGUYÊN TẮC CHUNG

### 1. Đọc trước khi viết
- Luôn đọc `AI_CONTEXT.md` để hiểu trạng thái dự án
- Kiểm tra `04_api_contract.md` trước khi tạo/sửa API calls
- Đọc Change Log để biết agent khác đã làm gì

### 2. Ghi lại sau khi làm
- Cập nhật `AI_CONTEXT.md` sau mỗi thay đổi quan trọng
- Commit với message rõ ràng
- Thông báo nếu thay đổi ảnh hưởng đến agent khác

### 3. Tránh xung đột
- Không sửa file của agent khác trừ khi được yêu cầu
- Sử dụng API Contract làm "hợp đồng" giữa Frontend và Backend
- Khi cần thay đổi contract, phải thông báo trước

## 📁 CẤU TRÚC FILES

```
.ai-rules/
├── 00_overview.md          # File này - Tổng quan
├── 01_general_rules.md     # Quy tắc chung cho tất cả agents
├── 02_frontend_rules.md    # Quy tắc cho Frontend Specialist
├── 03_backend_rules.md     # Quy tắc cho Backend Specialist
├── 04_api_contract.md      # API Contract - Hợp đồng giữa FE & BE
└── 05_sync_log.md          # Log đồng bộ giữa các agents
```

## 🔄 WORKFLOW

```
┌─────────────────┐     ┌─────────────────┐
│    Frontend     │     │    Backend      │
│   Specialist    │     │   Specialist    │
└────────┬────────┘     └────────┬────────┘
         │                       │
         │   ┌───────────────┐   │
         └──►│ API Contract  │◄──┘
             │ (04_api_...)  │
             └───────┬───────┘
                     │
             ┌───────▼───────┐
             │  AI_CONTEXT   │
             │  (shared)     │
             └───────────────┘
```

## ⚠️ QUAN TRỌNG

1. **KHÔNG** tự ý thay đổi API Contract mà không thông báo
2. **LUÔN** kiểm tra sync_log trước khi bắt đầu task mới
3. **GHI** lại mọi thay đổi quan trọng vào sync_log

---

**Last Updated**: 2026-01-08
