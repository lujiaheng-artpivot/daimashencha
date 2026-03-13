# CLAUDE.md — 项目上下文与 AI 协作规范

> 本文件供 Claude Code 在每次会话启动时读取，定义项目架构、编码规范和工作流标准。
> 所有 AI 辅助开发（包括 vibe coding 后续维护）都必须遵循此文件。

---

## 🏗️ 架构概览

- **框架**: Next.js 14+ (App Router)
- **语言**: TypeScript (strict mode)
- **样式**: Tailwind CSS + shadcn/ui
- **状态管理**: React Server Components 优先，客户端状态用 Zustand
- **数据层**: Supabase / Prisma（根据实际项目调整）
- **部署**: Vercel

## 📁 目录结构

```
src/
├── app/              # Next.js App Router 页面和布局
│   ├── (auth)/       # 认证相关路由组
│   ├── (dashboard)/  # 主应用路由组
│   ├── api/          # API Route Handlers
│   ├── layout.tsx    # 根布局
│   └── page.tsx      # 首页
├── components/       # 可复用 UI 组件
│   ├── ui/           # shadcn/ui 基础组件
│   ├── forms/        # 表单组件
│   ├── layouts/      # 布局组件
│   └── features/     # 功能模块组件
├── lib/              # 工具函数和配置
│   ├── utils.ts      # 通用工具
│   ├── db.ts         # 数据库连接
│   └── auth.ts       # 认证配置
├── hooks/            # 自定义 React Hooks
├── types/            # TypeScript 类型定义
├── styles/           # 全局样式
└── constants/        # 常量定义
```

## 📝 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| React 组件 | PascalCase | `UserProfile.tsx` |
| Hook | camelCase + use 前缀 | `useAuth.ts` |
| 工具函数 | camelCase | `formatDate.ts` |
| 类型文件 | PascalCase | `User.types.ts` |
| API 路由 | kebab-case 目录 | `app/api/user-profile/route.ts` |
| 常量 | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT` |
| CSS 类 | Tailwind 优先，自定义用 kebab-case | `card-header` |

## 🔀 Git 分支策略

- `main` — 受保护，必须通过 PR 和 CI 检查
- `develop` — 开发主分支
- `feature/<描述>` — 功能分支，如 `feature/add-user-auth`
- `fix/<描述>` — 修复分支，如 `fix/login-redirect`
- `refactor/<描述>` — 重构分支，如 `refactor/api-layer`

## 💬 Commit 规范 (Conventional Commits)

```
<type>(<scope>): <description>

类型: feat | fix | refactor | docs | style | test | chore | perf
范围: 可选，如 auth, ui, api, db
```

示例:
- `feat(auth): add Google OAuth login`
- `refactor(api): extract common middleware`
- `docs: add inline comments for vibe-coded modules`

## 🧪 测试要求

- 新组件必须有对应的测试文件（Jest + React Testing Library）
- API 路由需要有集成测试
- 工具函数需要单元测试，覆盖率目标 > 80%
- 测试文件命名: `*.test.ts` / `*.test.tsx`

## 🤖 AI 协作指令

### 对 Claude Code 的特别指示：

1. **局部修改优先**: 绝对不要重写整个文件。只修改需要改的函数/组件。
2. **保留注释**: 已有的中文注释和 JSDoc 必须保留，除非明确要求更新。
3. **类型安全**: 所有修改必须通过 TypeScript strict 检查，不允许 `any`。
4. **先理解再改**: 在修改任何 vibe coding 生成的代码前，先用 `// [AI-REVIEWED]` 标注已审查的函数。
5. **拆分大文件**: 如果发现单个文件超过 300 行，建议拆分并说明理由。
6. **添加注释标准**:
   - 模块顶部: 用中文描述模块职责和依赖
   - 复杂函数: JSDoc 格式，包含 @description @param @returns @example
   - 关键逻辑: 用 `// NOTE:` 解释为什么这样写
   - vibe coding 遗留: 用 `// TODO: [VIBE-LEGACY]` 标记需要后续优化的部分

### 代码质量标准：

- 单个函数不超过 50 行
- 单个组件文件不超过 200 行（不含样式）
- 嵌套不超过 3 层
- 圈复杂度不超过 10
- 无未使用的导入和变量

## 🏗️ 构建和运行命令

```bash
# 开发
npm run dev          # 启动开发服务器
npm run build        # 生产构建
npm run lint         # ESLint 检查
npm run lint:fix     # ESLint 自动修复
npm run type-check   # TypeScript 类型检查
npm run test         # 运行测试
npm run test:watch   # 测试监听模式

# 代码质量
npm run format       # Prettier 格式化
npm run analyze      # Bundle 分析
```

## 📦 关键依赖说明

（根据项目实际情况补充）

- `next`: App Router + RSC
- `typescript`: Strict mode
- `tailwindcss`: 样式方案
- `@shadcn/ui`: 组件库
- `zustand`: 客户端状态
- `zod`: 运行时类型校验
- `prisma` / `@supabase/supabase-js`: 数据层
