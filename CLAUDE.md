# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 使用中文回复

## 使用英文注释

## 常用开发命令

### 开发环境
- `pnpm dev` - 启动开发服务器（端口 5177，使用 Turbo 模式）
- `pnpm typecheck` - TypeScript 类型检查
- `pnpm check` - 运行 Biome 代码检查
- `pnpm check:write` - 自动修复 Biome 检查问题
- `pnpm lint` - 完整的代码检查（typecheck + Biome 检查和修复）

### 构建和预览
- `pnpm build` - 构建生产版本
- `pnpm preview` - 构建并启动预览服务器
- `pnpm start` - 启动生产服务器

### 数据库
通过以下命令连接数据库 psql -U zhangziheng -d postgres

## 架构概述

这是基于 T3 Stack 的 Next.js 应用，采用了以下技术栈：
- **Next.js 15** (App Router)
- **tRPC** - 类型安全的 API 层
- **Drizzle ORM** - 数据库 ORM，使用 PostgreSQL
- **NextAuth.js** - 身份认证（GitHub OAuth + Email/Nodemailer + Resend）
- **Tailwind CSS** + **Shadcn/UI** - 样式和 UI 组件
- **React Query** - 客户端状态管理
- **Biome** - 代码检查和格式化（替代 ESLint 和 Prettier）

### 目录结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── (main)/            # 主应用路由组（需要认证）
│   ├── login/             # 登录页面
│   └── api/               # API 路由
├── components/            # React 组件
│   ├── ui/               # Shadcn/UI 基础组件
│   ├── layout/           # 布局相关组件
│   └── login/            # 登录相关组件
├── server/               # 服务器端代码
│   ├── api/              # tRPC 路由定义
│   ├── auth/             # NextAuth 配置
│   └── db/               # 数据库 schema 和连接
├── trpc/                 # tRPC 客户端配置
├── lib/                  # 工具函数
└── hooks/                # React hooks
```

### 关键架构要点

1. **认证流程**:
   - 支持 GitHub OAuth、邮箱魔法链接（Nodemailer）和 Resend 三种认证方式
   - middleware 保护主应用路由，未认证用户重定向到 `/login`
   - 使用数据库会话策略，会话有效期 90 天
2. **tRPC 集成**: API 路由在 `src/server/api/routers/` 中定义，自动生成类型安全的客户端
3. **数据库**:
   - 使用 Drizzle ORM，schema 定义在 `src/server/db/schema.ts`
   - 使用多项目 schema 前缀 `ai-chat-next_`
4. **组件系统**: 基于 Radix UI 和 Tailwind CSS 的设计系统
5. **环境配置**: 使用 `@t3-oss/env-nextjs` 进行类型安全的环境变量管理

### 添加新功能时

1. **API 路由**: 在 `src/server/api/routers/` 创建新路由，并在 `root.ts` 中注册
2. **数据库修改**: 更新 `schema.ts`，运行 `pnpm db:generate` 和 `pnpm db:push`
3. **页面组件**: 在 `src/app/` 下创建新页面，受保护页面放在 `(main)` 路由组
4. **UI 组件**: 使用 Shadcn/UI 基础组件，放在 `components/ui/`

### 环境变量配置

项目使用 `@t3-oss/env-nextjs` 进行类型安全的环境变量管理，配置在 `src/env.js`。

必需的环境变量：
- `DATABASE_URL` - PostgreSQL 数据库连接字符串
- `NEXTAUTH_SECRET` - NextAuth 密钥（生产环境必需）
- `GITHUB_ID` / `GITHUB_SECRET` - GitHub OAuth 应用凭据
- `EMAIL_SERVER_*` - SMTP 服务器配置（用于 Nodemailer）
- `AUTH_RESEND_KEY` - Resend API 密钥
- `EMAIL_FROM` - 发送邮件的地址
- `NEXT_PUBLIC_WEBSITE_NAME` - 网站名称

### 代码质量

使用 Biome 作为代码格式化和检查工具，不使用 ESLint 或 Prettier。在提交前运行 `pnpm lint` 确保代码质量。