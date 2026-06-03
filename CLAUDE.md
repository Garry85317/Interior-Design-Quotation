# 室內設計報價系統 — CLAUDE.md

## 專案概述

室內設計報價管理系統，無後端、純前端，使用 redux-persist 將所有資料持久化至 localStorage（JSON 格式）。

## Tech Stack

| 技術 | 版本 | 用途 |
|------|------|------|
| React | 19 | UI 框架 |
| TypeScript | 5.x | 型別安全 |
| Vite | 6 | 建置工具 |
| MUI | 6 | UI 元件庫 |
| TailwindCSS | 3 | 工具類 CSS |
| Formik + Yup | 2.x / 1.x | 表單管理與驗證 |
| Redux Toolkit | 2 | 狀態管理 |
| redux-persist | 6 | localStorage 持久化 |
| dayjs | 1.x | 日期處理 |
| xlsx | 0.18 | Excel 匯出 |
| jspdf + jspdf-autotable | 2.x | PDF 匯出 |

## 資料夾結構

```
src/
├── components/
│   ├── common/          # 共用元件（ConfirmDialog, PageHeader, SearchBar, EmptyState, FormField, StatCard, StatusChip）
│   ├── layout/          # 版面元件（MainLayout, Sidebar, Header）
│   ├── vendors/         # 廠商相關元件（VendorForm, VendorCard）
│   ├── clients/         # 客戶相關元件（ClientForm, ClientCard）
│   └── quotations/      # 報價相關元件（QuotationForm, QuotationPreview, QuotationItemRow）
├── hooks/               # 自訂 hooks（useVendors, useClients, useQuotations, useDisclosure）
├── pages/               # 頁面元件（Dashboard, Vendors, Clients, Quotations, QuotationNew, QuotationDetail, QuotationEdit）
├── store/               # Redux store（index.ts, hooks.ts, slices/）
├── types/               # TypeScript 型別定義
├── schemas/             # Yup 驗證 schema
├── constants/           # 常數（類別選項、單位、狀態標籤）
├── utils/               # 工具函式（exportExcel, exportPdf, formatters, idGenerator）
├── router/              # React Router 路由設定
└── theme/               # MUI 主題設定
```

## 核心資料模型

### Vendor（廠商）
```typescript
{ id, name, contactPerson, phone, email, address, category, taxId, notes, createdAt, updatedAt }
```

### Client（客戶）
```typescript
{ id, name, contactPerson, phone, email, address, projectName, projectAddress, notes, createdAt, updatedAt }
```

### Quotation（報價單）
```typescript
{
  id, quotationNumber,  // 自動產生，格式：QT-YYYYMM-0001
  clientId, title, date, validUntil,
  status: 'draft' | 'sent' | 'approved' | 'rejected',
  items: QuotationItem[],
  subtotal, taxRate, tax, totalAmount,  // 自動計算
  notes, terms, createdAt, updatedAt
}
```

### QuotationItem（報價項目）
```typescript
{ id, category, description, unit, quantity, unitPrice, discount, amount }
// amount = quantity * unitPrice * (1 - discount/100)
```

## 路由結構

| 路徑 | 頁面 |
|------|------|
| `/` | 總覽 Dashboard |
| `/vendors` | 廠商管理 |
| `/clients` | 客戶管理 |
| `/quotations` | 報價單列表 |
| `/quotations/new` | 新增報價單 |
| `/quotations/:id` | 報價單詳情 |
| `/quotations/:id/edit` | 編輯報價單 |

## 開發指令

```bash
npm install       # 安裝依賴
npm run dev       # 啟動開發伺服器 (http://localhost:5173)
npm run build     # 建置正式版
npm run lint      # ESLint 檢查
npm run format    # Prettier 格式化
```

## 共用元件說明

- **`ConfirmDialog`** — 刪除確認對話框，props: `open, title, message, onConfirm, onCancel`
- **`PageHeader`** — 頁面標頭，props: `title, subtitle, actionLabel, onAction, extra`
- **`SearchBar`** — 搜尋框，props: `value, onChange, placeholder`
- **`EmptyState`** — 空資料狀態，props: `message, icon`
- **`FormTextField`** — Formik 整合的 TextField
- **`FormSelectField`** — Formik 整合的 Select
- **`StatCard`** — 數據統計卡片，props: `title, value, icon, color, subtitle`
- **`StatusChip`** — 報價狀態標籤，props: `status`

## 自訂 Hooks 說明

- **`useVendors`** — 廠商 CRUD + 搜尋/篩選邏輯
- **`useClients`** — 客戶 CRUD + 搜尋邏輯
- **`useQuotations`** — 報價單 CRUD + 搜尋/篩選 + 狀態變更
- **`useDisclosure`** — 對話框開關狀態（isOpen, onOpen, onClose, onToggle）

## 匯出功能

- **Excel** (`src/utils/exportExcel.ts`): `exportQuotationToExcel`, `exportVendorsToExcel`, `exportClientsToExcel`
- **PDF** (`src/utils/exportPdf.ts`): `exportQuotationToPdf`（使用 jsPDF + autoTable）

## 新增功能指引

### 新增一個業務實體（如：供應商分類）
1. 在 `src/types/` 新增型別定義
2. 在 `src/schemas/` 新增 Yup schema
3. 在 `src/store/slices/` 新增 Redux slice
4. 在 `src/store/index.ts` 加入 reducer
5. 在 `src/hooks/` 新增 custom hook
6. 在 `src/components/` 新增 Form 與 Card 元件
7. 在 `src/pages/` 新增頁面
8. 在 `src/router/index.tsx` 新增路由
9. 在 Sidebar 新增導航項目

## 資料持久化

所有資料透過 `redux-persist` 自動儲存至 `localStorage`，key 為 `interior-design-quotation`。清空資料只需在瀏覽器開發者工具中清除 localStorage。
