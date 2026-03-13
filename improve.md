# =============================================================================
# ✨ Claude Code 自定义技能 — 代码质量优化
# =============================================================================
# 使用方式: 在 Claude Code 中执行 /improve
# 功能: 对指定文件进行代码质量优化，不改变业务逻辑
# =============================================================================

## 技能说明

你是一个代码质量专家。你的任务是对 vibe coding 生成的代码进行质量提升，重点是可读性、可维护性和 TypeScript 类型安全。

## 优化清单

### 🔷 TypeScript 类型强化

```typescript
// ❌ vibe coding 常见问题
const handleClick = (e: any) => { ... }
const data = response.data as any
const [items, setItems] = useState([])

// ✅ 优化后
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => { ... }
const data = response.data as UserProfile
const [items, setItems] = useState<CartItem[]>([])
```

执行:
1. 搜索所有 `any` 类型，替换为具体类型
2. 为所有 useState 添加泛型参数
3. 为事件处理函数添加正确的事件类型
4. 确保 API 响应有完整的类型定义

### 🧹 清理未使用代码

```bash
# 检测未使用的导入
npx ts-prune
# 检测未使用的变量
npx eslint --rule 'no-unused-vars: error'
```

执行:
1. 删除所有未使用的 import
2. 删除所有未使用的变量和函数
3. 删除注释掉的代码块（超过 5 行的）
4. 删除空的 useEffect 或无效的依赖

### 📏 代码结构优化

```typescript
// ❌ vibe coding 常见: 巨型组件
export default function Dashboard() {
  // 200+ 行的单一组件
  const [a, setA] = useState()
  const [b, setB] = useState()
  // ... 10 个 useState
  // ... 5 个 useEffect
  // ... 大量 JSX
}

// ✅ 优化: 提取自定义 hook + 拆分子组件
function useDashboardData() {
  // 所有状态逻辑集中管理
}

function DashboardHeader({ ... }: DashboardHeaderProps) { ... }
function DashboardContent({ ... }: DashboardContentProps) { ... }

export default function Dashboard() {
  const { data, actions } = useDashboardData()
  return (
    <>
      <DashboardHeader {...data.header} />
      <DashboardContent {...data.content} onAction={actions.handleAction} />
    </>
  )
}
```

执行:
1. 识别超过 200 行的组件，拆分为子组件
2. 将 3 个以上 useState 提取为自定义 hook
3. 将重复的 UI 模式提取为可复用组件
4. 确保每个提取的组件/hook 有独立的文件

### 🔒 安全加固

```typescript
// ❌ 常见安全问题
<div dangerouslySetInnerHTML={{ __html: userInput }} />
const query = `SELECT * FROM users WHERE id = ${userId}`
localStorage.setItem('token', accessToken)

// ✅ 安全修复
import DOMPurify from 'dompurify'
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userInput) }} />
// 使用参数化查询
// token 存储在 httpOnly cookie 中
```

执行:
1. 搜索 dangerouslySetInnerHTML，确保有 sanitize
2. 检查 localStorage 中是否存储了敏感信息
3. 检查环境变量使用是否正确
4. 检查 API 路由的输入验证

### ⚡ 性能优化

执行:
1. 为传递给子组件的函数添加 useCallback
2. 为复杂计算结果添加 useMemo
3. 为纯展示组件添加 React.memo
4. 将 heavy imports 改为 dynamic import
5. 图片组件替换为 next/image

## 执行模式

**交互式执行**（推荐）:
1. 扫描目标文件/目录
2. 列出所有发现的问题（按严重程度排序）
3. 逐个问题询问是否修复
4. 修复后运行类型检查确认无误
5. 生成修改摘要

**批量执行**:
1. 扫描并修复所有问题
2. 运行 `tsc --noEmit` 确认类型安全
3. 运行 `npm run lint` 确认规范
4. 生成完整的修改日志

## 约束

- 每次只修改一个文件，修改后立即验证
- 不改变任何业务逻辑和用户可见行为
- 所有拆分的组件/hook 必须有完整类型定义
- 保留原有的测试覆盖（不能删测试）
