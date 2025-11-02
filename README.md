# MarketHub - E-commerce Platform

Dự án E-commerce Platform được xây dựng với React + TypeScript + Vite.

## 🚀 Công nghệ sử dụng

- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **ESLint** - Code Linting

## 📁 Cấu trúc dự án

```
fe-markethub/
├── public/                 # Thư mục chứa các file tĩnh, không qua quá trình build của Vite
│   ├── favicon.ico        # Biểu tượng của trang
│   ├── manifest.json      # File cấu hình PWA
│   ├── robots.txt         # File hướng dẫn bot tìm kiếm
│   └── vite.svg           # Logo Vite
│
├── src/                   # Thư mục chứa toàn bộ mã nguồn
│   ├── components/        # Các component con, có thể chia thành các thư mục nhỏ hơn theo chức năng
│   │   ├── Common/       # Các component dùng chung (Button, Input, Modal...)
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── index.ts  # Barrel exports
│   │   └── Feature/      # Các component theo tính năng cụ thể
│   │       └── index.ts
│   │
│   ├── pages/             # Các component đại diện cho mỗi trang (trong ứng dụng dùng router)
│   │   ├── HomePage.tsx
│   │   └── index.ts      # Barrel exports
│   │
│   ├── hooks/             # Custom hooks
│   │   ├── useLocalStorage.ts
│   │   └── index.ts      # Barrel exports
│   │
│   ├── contexts/          # React contexts (quản lý state toàn cục)
│   │   ├── AppContext.tsx
│   │   └── index.ts      # Barrel exports
│   │
│   ├── services/          # Các module giao tiếp với API (axios, fetch...)
│   │   ├── api.ts
│   │   └── index.ts      # Barrel exports
│   │
│   ├── utils/             # Các hàm tiện ích, helper
│   │   ├── dateUtils.ts
│   │   ├── performanceUtils.ts
│   │   └── index.ts      # Barrel exports
│   │
│   ├── constants/         # Các hằng số
│   │   ├── routes.ts
│   │   ├── apiEndpoints.ts
│   │   └── index.ts      # Barrel exports
│   │
│   ├── assets/            # Tài nguyên tĩnh (images, styles, fonts...)
│   │   ├── images/
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   └── index.css
│   │   └── fonts/
│   │
│   ├── App.tsx            # Component gốc của ứng dụng
│   ├── App.css            # (Đã di chuyển vào assets/styles/App.css)
│   ├── main.tsx           # Điểm khởi đầu của ứng dụng (nơi render App vào DOM)
│   ├── index.css          # (Đã di chuyển vào assets/styles/index.css)
│   └── vite-env.d.ts      # Type definitions cho Vite env variables
│
├── index.html             # File HTML chính (Vite yêu cầu ở root, không phải trong public)
├── .editorconfig          # Cấu hình Editor (LF line endings)
├── .gitattributes         # Git attributes (LF line endings)
├── .gitignore             # File cấu hình bỏ qua cho git
├── .env.example           # Template cho biến môi trường
├── .env                   # File biến môi trường (không commit)
├── .prettierrc            # Cấu hình Prettier
├── .prettierignore        # Prettier ignore patterns
├── eslint.config.js       # Cấu hình ESLint
├── vite.config.ts         # Cấu hình Vite
├── tsconfig.json          # Cấu hình TypeScript
├── tsconfig.app.json       # TypeScript config cho app
├── tsconfig.node.json      # TypeScript config cho node
├── package.json           # File cấu hình dự án (dependencies, scripts)
├── pnpm-lock.yaml         # File lock phiên bản package (tự động tạo)
└── README.md              # Mô tả dự án
```

## 🛠️ Cài đặt và chạy

### Yêu cầu

- Node.js >= 18
- pnpm (hoặc npm/yarn)

### Cài đặt dependencies

```bash
pnpm install
```

### Chạy development server

```bash
pnpm dev
```

### Build cho production

```bash
pnpm build
```

### Preview build

```bash
pnpm preview
```

### Lint code

```bash
# Kiểm tra linting
pnpm lint

# Tự động sửa linting errors
pnpm lint:fix
```

### Format code

```bash
# Format code với Prettier
pnpm format

# Kiểm tra format (không thay đổi files)
pnpm format:check
```

## ⚙️ Cấu hình

### Environment Variables

Copy file `.env.example` thành `.env` và cập nhật các giá trị:

```env
VITE_APP_ENV=development
VITE_APP_NAME=MarketHub
VITE_API_URL=http://localhost:3000/api
```

### Line Endings

Dự án được cấu hình để sử dụng **LF** (Unix-style) line endings cho tất cả files:

- `.editorconfig` - Cấu hình cho editor
- `.gitattributes` - Đảm bảo Git convert sang LF

## 📝 Quy ước đặt tên

- **Components**: PascalCase (ví dụ: `Button.tsx`, `ProductCard.tsx`)
- **Hooks**: camelCase với prefix `use` (ví dụ: `useLocalStorage.ts`)
- **Utils/Helpers**: camelCase (ví dụ: `dateUtils.ts`)
- **Constants**: UPPER_SNAKE_CASE (ví dụ: `API_ENDPOINTS`)
- **Files/Folders**: camelCase hoặc kebab-case

## 🎯 Tính năng

- ✅ Cấu trúc thư mục rõ ràng, dễ maintain
- ✅ TypeScript với type safety
- ✅ ESLint với rules phù hợp
- ✅ Environment variables support
- ✅ API service với timeout và error handling
- ✅ Custom hooks (useLocalStorage)
- ✅ Context API cho state management
- ✅ Utility functions (date formatting, debounce/throttle)
- ✅ Constants cho routes và API endpoints
- ✅ PWA support (manifest.json)

## 📦 Scripts

- `pnpm dev` - Chạy development server
- `pnpm build` - Build cho production
- `pnpm preview` - Preview build
- `pnpm lint` - Chạy ESLint
- `pnpm lint:fix` - Tự động sửa ESLint errors
- `pnpm format` - Format code với Prettier
- `pnpm format:check` - Kiểm tra format code (không thay đổi files)

## 🔧 Cấu hình ESLint

ESLint được cấu hình với:

- TypeScript support
- React hooks rules
- React refresh rules
- Custom rules cho unused variables (cho phép `_` prefix)
- Console warnings (chỉ cho phép `warn` và `error`)

## 🎨 Cấu hình Prettier

Prettier được cấu hình với:

- Single quotes
- No semicolons
- 2 spaces indentation
- LF line endings (giống với EditorConfig)
- Trailing commas (ES5)
- Arrow parens avoid

## 🌐 Cấu hình Vite

Vite config bao gồm:

- React plugin
- Environment variables loading
- Server config (port 5173)
- Build optimization (code splitting)
- Preview config (port 4173)

## 📄 License

MIT
