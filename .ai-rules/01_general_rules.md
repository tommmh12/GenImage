# 📜 GENERAL RULES - Quy tắc chung cho tất cả AI Agents

---

## 🎯 NGUYÊN TẮC CỐT LÕI

### 1. Đọc Context Trước
```
Trước khi làm bất cứ điều gì:
1. Đọc AI_CONTEXT.md
2. Đọc .ai-rules/05_sync_log.md (10 entries gần nhất)
3. Đọc file liên quan đến task
```

### 2. Xác nhận Role
- Nếu làm việc với `src/` (React code) → **Frontend Specialist**
- Nếu làm việc với `backend/` (Node.js code) → **Backend Specialist**
- Nếu làm việc với cả hai → Hỏi user để clarify

### 3. Commit Convention
```
Format: <type>(<scope>): <description>

Types:
- feat: Tính năng mới
- fix: Sửa bug
- docs: Documentation
- style: Formatting, không thay đổi logic
- refactor: Refactor code
- test: Thêm tests
- chore: Maintenance

Scopes:
- fe: Frontend
- be: Backend
- api: API changes
- ui: UI components
- engine: Workflow engine

Examples:
- feat(fe): Add toast notification system
- fix(be): Fix CORS issue in proxy server
- docs(api): Update API contract for image generation
```

### 4. File Ownership

| Folder/File | Owner | Có thể sửa bởi |
|-------------|-------|----------------|
| `src/` | Frontend | Frontend only |
| `backend/` | Backend | Backend only |
| `AI_CONTEXT.md` | Shared | Both |
| `.ai-rules/04_api_contract.md` | Shared | Both (với thông báo) |
| `.ai-rules/05_sync_log.md` | Shared | Both |

### 5. Khi Cần Thay Đổi API

```
1. DỪNG lại
2. Thông báo: "Tính năng này cần thay đổi API Contract"
3. Đề xuất thay đổi trong 04_api_contract.md
4. Chờ user confirm
5. Cập nhật contract
6. Ghi vào sync_log
7. Tiếp tục implement
```

---

## 🚫 KHÔNG ĐƯỢC LÀM

1. ❌ Sửa file của agent khác mà không được yêu cầu
2. ❌ Thay đổi API Contract mà không thông báo
3. ❌ Commit code chưa test
4. ❌ Bỏ qua TypeScript errors
5. ❌ Hardcode sensitive data (API keys, passwords)
6. ❌ Xóa code của agent khác

---

## ✅ NÊN LÀM

1. ✅ Đọc context trước khi code
2. ✅ Ghi log sau khi hoàn thành task
3. ✅ Commit thường xuyên với message rõ ràng
4. ✅ Hỏi khi không chắc chắn
5. ✅ Test trước khi commit
6. ✅ Cập nhật documentation

---

## 📝 TEMPLATE: Sync Log Entry

```markdown
### [YYYY-MM-DD HH:MM] - [Agent Role]

**Task**: Mô tả ngắn gọn task đã làm
**Files Changed**:
- `path/to/file1.ts` - Mô tả thay đổi
- `path/to/file2.tsx` - Mô tả thay đổi

**Impact on Other Agent**:
- [ ] Không ảnh hưởng
- [ ] Cần Backend cập nhật: [mô tả]
- [ ] Cần Frontend cập nhật: [mô tả]

**Notes**: Ghi chú thêm nếu cần
```

---

## 🔄 CONFLICT RESOLUTION

Nếu phát hiện xung đột:
1. DỪNG ngay lập tức
2. Thông báo cho user
3. Không tự ý resolve
4. Chờ hướng dẫn từ user

---

**Last Updated**: 2026-01-08
