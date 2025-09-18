# Repository Guidelines

## 使用中文回复

## 项目结构与模块组织
- `src/app`：Next.js App Router 的页面、布局与 API 路由（如 `src/app/api/trpc/[trpc]/route.ts`）。
- `src/components`：UI 与业务组件（React/TSX）。
- `src/server`：tRPC 路由、NextAuth 配置、Drizzle 数据访问。
- `src/trpc`：tRPC 客户端/服务端辅助方法。
- `drizzle/` 与 `drizzle.config.ts`：Drizzle 模式与迁移（Postgres）。
- `public/` 静态资源；全局样式在 `src/styles/`。
- `docs/` 文档；环境变量文件位于 `.env*`（参考 `.env.example`）。

## 开发、构建与数据库命令
- `pnpm dev`：启动开发服务器（端口 5177）。
- `pnpm build`：生产构建；通过 `@t3-oss/env-nextjs` 校验环境变量。
- `pnpm preview`：先构建再本地启动。
- `pnpm start`：启动已构建应用。
- `pnpm typecheck`：仅执行 TypeScript 类型检查。
- `pnpm lint`：Biome Lint 与整理导入。
- `pnpm format`：Biome 格式化。
- 数据库：`./start-database.sh` 启动本地 Postgres；`pnpm db:generate | db:migrate | db:push | db:studio` 管理 Drizzle。

## 代码风格与命名约定
- `.editorconfig`：`ts/tsx/js` 使用 Tab（宽度 2），`json/yml` 使用 2 空格。
- 启用 TypeScript 严格模式（见 `tsconfig.json`）。
- 组件文件使用 PascalCase（如 `LoginForm.tsx`）；Hook 文件 kebab-case，导出 `useX`（如 `hooks/use-mobile.ts`）。
- 类名合成优先使用 `clsx/cva/cn`；Biome 检查并排序类名与导入。

## 测试指引
- 目前未配置专用测试框架；使用 `pnpm typecheck` 与 `pnpm lint` 进行基础校验。
- 若新增测试，推荐 Vitest（单测）与 Playwright（E2E）。测试与源码同目录：`Component.test.tsx`。
- 覆盖重点：服务端路由、认证流程与关键组件。

## 提交与 Pull Request 规范
- 提交遵循 Conventional Commits（如 `feat(auth): ...`、`fix(layout): ...`）。
- PR 需包含清晰描述、关联 issue、UI 截图（如有）与环境/迁移说明。
- 涉及数据库变更：更新 `src/server/db/schema.ts`，执行 `pnpm db:generate`，提交迁移 SQL，并说明数据回填策略。

## 安全与配置建议
- 切勿提交任何密钥；仅保留本地 `.env*`，新增变量请同步更新 `.env.example`。
- 构建阶段可用 `SKIP_ENV_VALIDATION=1` 跳过环境校验（仅构建场景）。
- 通过 `ALLOWED_DEV_ORIGINS`（JSON 字符串数组）限制开发来源。
