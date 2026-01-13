# 🛍️ MarketHub Frontend

> Modern e-commerce platform built with React 19, TypeScript, and Vite

## 🚀 Tech Stack

- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Vite (Rolldown)** - Build Tool
- **Zustand** - State Management
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **React Query** - Data Fetching

## 📁 Project Structure

```
src/
├── api/              # HTTP requests & API calls
├── assets/           # Static assets (images, fonts)
├── components/       # React components
│   ├── common/       # Reusable components
│   └── layout/       # Layout components
├── pages/            # Page components (route pages)
├── hooks/            # Custom React hooks
├── store/            # State management (Zustand)
├── routes/           # Routing configuration
├── utils/            # Utility functions
├── constants/        # Constants & configs
├── contexts/         # React contexts
├── styles/           # Global styles (SCSS)
├── types/            # TypeScript types
├── config/           # App configurations
├── lib/              # Third-party library setups
└── locales/          # i18n translations
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- pnpm 8+

### Installation

1. Clone repository
```bash
git clone <repo-url>
cd fe-markethub
```

2. Install dependencies
```bash
pnpm install
```

3. Setup environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Run development server
```bash
pnpm dev
```

## 📜 Available Scripts

```bash
# Development
pnpm dev              # Start dev server

# Build
pnpm build            # Build for production

# Lint & Format
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint errors
pnpm format           # Format code with Prettier
pnpm format:check     # Check code formatting

# Preview
pnpm preview          # Preview production build
```

## 🎯 Development Guidelines

### 🤖 AI Code Generation

This project follows strict coding standards. **AI tools MUST read `AI_CODING_RULES.md`** before generating any code.

Key points:
- All components use TypeScript
- Follow the established folder structure
- Use Tailwind CSS for styling
- Implement proper error handling
- Write JSDoc comments

### 📝 Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `Button.tsx` |
| Hooks | camelCase + use prefix | `useAuth.ts` |
| Utils | camelCase | `formatters.ts` |
| Types | PascalCase | `user.types.ts` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL` |

### 🔀 Import Order

```typescript
// 1. External libraries
import React from 'react';

// 2. Internal aliases
import { Button } from '@/components/common';

// 3. Relative imports
import styles from './Component.module.scss';

// 4. Types
import type { User } from '@/types';
```

## 🏗️ Building Features

When creating a new feature, follow this workflow:

1. **Define Types** → `src/types/[feature].types.ts`
2. **Create API** → `src/api/endpoints/[feature].api.ts`
3. **Add Store** (if needed) → `src/store/slices/[feature]Slice.ts`
4. **Create Hook** (if needed) → `src/hooks/use[Feature].ts`
5. **Build Components** → `src/components/[feature]/`
6. **Create Page** → `src/pages/[Feature]/`
7. **Add Route** → `src/routes/routes.config.tsx`
8. **Write Tests** → `tests/unit/[feature].test.tsx`

## 🧪 Testing

```bash
# Unit tests
pnpm test:unit

# Integration tests
pnpm test:integration

# E2E tests
pnpm test:e2e
```

## 📚 Documentation

- [API Documentation](docs/API.md)
- [Setup Guide](docs/SETUP.md)
- [AI Coding Rules](AI_CODING_RULES.md) ⭐ **Important for AI**

## 🌍 Environment Variables

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api
VITE_API_TIMEOUT=10000

# App Configuration
VITE_APP_NAME=MarketHub
VITE_APP_VERSION=1.0.0
VITE_APP_ENV=development
```

See `.env.example` for full configuration.

## 📦 Deployment

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 🤝 Contributing

1. Read `AI_CODING_RULES.md` carefully
2. Follow the established code structure
3. Write meaningful commit messages
4. Ensure code passes linting
5. Add tests for new features

## 📄 License

MIT License - See LICENSE file for details

---

**Built with ❤️ by MarketHub Team**
