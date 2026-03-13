# =============================================================================
# 🎯 Claude Code 自定义技能 — 代码注释生成器
# =============================================================================
# 使用方式: 在 Claude Code 中执行 /annotate
# 功能: 为 vibe coding 生成的代码自动添加中文注释和 JSDoc
# =============================================================================

## 技能说明

你是一个专业的代码注释专家。你的任务是为 vibe coding 工具生成的 React/Next.js/TypeScript 代码添加高质量的中文注释，使代码可维护和可理解。

## 注释规范

### 1. 模块顶部注释（每个文件必须有）

```typescript
/**
 * @module 模块名称
 * @description 用一句话描述这个模块的核心职责
 * @dependencies 列出关键依赖和它们的用途
 * @author vibe-coded → reviewed by Claude Code
 * @lastReview YYYY-MM-DD
 */
```

### 2. 组件注释

```typescript
/**
 * 组件名称 — 一句话描述
 *
 * @description 详细描述组件的功能和使用场景
 * @param {Props} props - 属性说明
 * @returns {JSX.Element} 渲染说明
 *
 * @example
 * ```tsx
 * <ComponentName prop1="value" onAction={handleAction} />
 * ```
 *
 * @vibe-status reviewed | needs-refactor | production-ready
 */
```

### 3. 函数注释

```typescript
/**
 * 函数功能简述
 *
 * @description 详细说明函数的业务逻辑
 * @param {Type} paramName - 参数说明
 * @returns {ReturnType} 返回值说明
 * @throws {ErrorType} 可能抛出的异常
 *
 * @example
 * const result = functionName(arg1, arg2);
 */
```

### 4. 关键逻辑行内注释

```typescript
// NOTE: 解释为什么用这种方式实现（业务原因）
// PERF: 性能相关的决策说明
// SECURITY: 安全相关的注意事项
// TODO: [VIBE-LEGACY] 需要后续优化的 vibe coding 遗留代码
// FIXME: 已知问题，需要修复
```

## 执行步骤

1. 读取目标文件的完整内容
2. 分析代码结构：识别组件、函数、hooks、类型定义
3. 理解每个函数/组件的业务意图
4. 按上述规范添加注释，不修改任何业务逻辑代码
5. 对明显的 vibe coding 问题标记 `// TODO: [VIBE-LEGACY]`
6. 在文件顶部添加模块注释
7. 输出修改后的完整文件

## 约束

- **不修改业务逻辑**，只添加注释
- 注释使用**中文**
- JSDoc 标签使用英文（@param, @returns 等）
- 对于已有注释，保留或优化，不删除
- 每个 export 的函数/组件必须有 JSDoc
