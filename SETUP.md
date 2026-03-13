# 🛠️ Vibe Coding 代码管理工具链 — 完整部署指南

> 本指南帮助你从 "vibe coding 一把梭" 升级到 "专业级代码管理"，
> 实现局部修改、自动审查、架构优化的完整工作流。

---

## 📦 工具包内容

```
vibe-code-toolkit/
├── CLAUDE.md                          # Claude Code 项目上下文（最核心）
├── .coderabbit.yaml                   # CodeRabbit AI 审查配置
├── eslint.config.mjs                  # ESLint 规则（针对 vibe coding 优化）
├── .github/
│   └── workflows/
│       └── ai-code-review.yml         # GitHub Actions CI/CD
├── .claude/
│   └── skills/
│       ├── annotate.md                # /annotate 命令 — 自动注释
│       ├── review-arch.md             # /review-arch 命令 — 架构审查
│       └── improve.md                 # /improve 命令 — 代码质量优化
├── .vscode/
│   ├── settings.json                  # VS Code 项目设置
│   └── extensions.json                # 推荐扩展列表
└── docs/
    └── SETUP.md                       # 本文件
```

---

## 🚀 一键部署步骤

### Step 1: 把配置文件复制到你的 GitHub 项目

```bash
# 克隆你的项目（如果还没克隆）
git clone https://github.com/你的用户名/你的项目.git
cd 你的项目

# 复制所有配置文件到项目根目录
# （假设你已下载 vibe-code-toolkit 文件夹）
cp -r vibe-code-toolkit/CLAUDE.md ./
cp -r vibe-code-toolkit/.coderabbit.yaml ./
cp -r vibe-code-toolkit/eslint.config.mjs ./
cp -r vibe-code-toolkit/.github ./
cp -r vibe-code-toolkit/.claude ./
cp -r vibe-code-toolkit/.vscode ./

# 提交
git add -A
git commit -m "chore: add vibe coding quality toolkit"
git push origin main
```

### Step 2: 安装 CodeRabbit（免费 AI 审查）

1. 访问 https://github.com/apps/coderabbitai
2. 点击 "Install"
3. 选择你的仓库
4. 完成！之后每个 PR 都会自动收到 AI 审查评论

### Step 3: 配置 GitHub Actions Secrets

如果你要使用 Qodo PR-Agent（可选，与 CodeRabbit 二选一或并用）:

1. 去你的 GitHub 仓库 → Settings → Secrets and variables → Actions
2. 添加 `OPENAI_KEY`（Qodo 需要 OpenAI key）
3. `GITHUB_TOKEN` 已自动提供，无需手动配置

### Step 4: 安装 Claude Code

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# 验证安装
claude --version

# 进入你的项目目录
cd 你的项目

# 启动 Claude Code（首次需要认证）
claude
```

### Step 5: 安装项目依赖（ESLint 相关）

```bash
# 如果还没有这些依赖，安装它们
npm install -D eslint @eslint/eslintrc eslint-config-next prettier

# TypeScript 严格模式（确保 tsconfig.json 中有）
# "strict": true
```

### Step 6: 自定义 CLAUDE.md

打开 `CLAUDE.md`，根据你的实际项目修改:
- 目录结构（对照实际结构调整）
- 关键依赖说明
- 数据层技术选型（Supabase/Prisma/其他）
- 构建命令（确保和 package.json 一致）

---

## 🎮 日常使用工作流

### 场景 1: 需要修改某个功能

```
❌ 之前: 回到 Claude chat，重新描述整个项目，重新生成 → 浪费 token
✅ 现在:
```

```bash
# 进入项目
cd 你的项目
claude

# 告诉 Claude Code 你要改什么（它已经理解了整个代码库）
> 修改 src/components/UserProfile.tsx 中的头像上传逻辑，
> 改为支持裁剪后再上传，使用 react-image-crop 库

# Claude Code 会:
# 1. 读取现有文件
# 2. 只修改相关的函数
# 3. 保留其他代码不变
# 4. 自动运行类型检查
```

### 场景 2: 给 vibe coding 代码加注释

```bash
claude
> /annotate src/components/Dashboard.tsx

# 或者批量注释整个目录
> /annotate src/components/
```

### 场景 3: 做架构审查

```bash
claude
> /review-arch

# Claude Code 会扫描整个项目，生成架构审查报告
# 报告保存在 docs/architecture-review.md
```

### 场景 4: 代码质量优化

```bash
claude
> /improve src/app/api/

# 交互式模式：逐个问题确认是否修复
# 批量模式：加 --batch 参数一次性修复所有
```

### 场景 5: 提交代码并触发自动审查

```bash
# 创建功能分支
git checkout -b feature/add-avatar-crop

# 提交修改
git add -A
git commit -m "feat(profile): add avatar crop before upload"

# 推送并创建 PR
git push origin feature/add-avatar-crop
# 在 GitHub 上创建 PR → 自动触发:
#   1. TypeScript 类型检查
#   2. ESLint 代码规范
#   3. 单元测试
#   4. CodeRabbit AI 审查
#   5. Bundle 大小检查
```

---

## 💰 成本对比

| 方案 | 月成本 | 说明 |
|------|--------|------|
| **Claude Pro + Claude Code** | $20 | 核心工具，局部修改省 token |
| **CodeRabbit (免费层)** | $0 | 每月有限次 PR 审查 |
| **Qodo PR-Agent (开源)** | $0 | 自托管，需要 OpenAI key |
| **GitHub Actions** | $0 | 公开仓库免费，私有仓库有免费额度 |
| **SonarCloud (可选)** | $0 | 开源项目免费 |

**对比之前**: 每次改功能重新 vibe coding，一个复杂功能可能消耗几万 token
**现在**: Claude Code 局部修改，同样的修改只需几千 token

---

## ❓ 常见问题

**Q: Claude Code 的 /annotate 等自定义命令不生效？**
A: 确保 `.claude/skills/` 目录已提交到 Git 并且在项目根目录。
   重启 Claude Code 会话: 退出后重新运行 `claude`

**Q: CodeRabbit 审查结果太多噪音？**
A: 编辑 `.coderabbit.yaml` 中的 `ignore_paths` 添加不需要审查的文件。
   也可以在 PR 评论中回复 CodeRabbit 调整审查行为。

**Q: ESLint 规则太严格了？**
A: `eslint.config.mjs` 中把 `error` 改为 `warn` 或 `off`。
   建议先用 `warn` 过渡，等代码质量稳定后再升级为 `error`。

**Q: 我有多个 vibe coding 项目，每个都要配一遍吗？**
A: 可以把这个 toolkit 做成一个 Git template repository，
   新项目用 `Use this template` 一键创建。

---

## 🔗 参考链接

- [Claude Code 文档](https://code.claude.com/docs)
- [CodeRabbit 配置指南](https://docs.coderabbit.ai)
- [Qodo PR-Agent GitHub](https://github.com/qodo-ai/pr-agent)
- [Next.js 文档](https://nextjs.org/docs)
- [Conventional Commits 规范](https://www.conventionalcommits.org)
