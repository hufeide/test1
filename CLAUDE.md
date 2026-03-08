# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## 项目概述

Harness 技能示例项目 - 用于学习和测试自动化项目引导系统。

## 技术栈

- 前端：HTML/CSS/JavaScript
- 工具：Harness Skill (自动化引导系统)

## 开发命令

```bash
# 运行测试
npm test

# 运行 lint
npm run lint
```

## 项目结构

```
├── config/          # 项目配置
│   ├── project.json # GitHub 项目信息
│   ├── permissions.json # 权限配置
│   └── env.json     # 环境配置
├── docs/            # 文档
│   ├── plans/       # 计划文档
│   └── decisions/   # 决策记录
├── scripts/         # 工具脚本
├── src/             # 源代码（所有代码文件）
│   ├── html/        # HTML 文件
│   ├── css/         # CSS 样式文件
│   ├── js/          # JavaScript 文件
│   └── images/      # 图片资源
├── tests/           # 测试文件
└── dist/            # 构建输出（HTML/CSS/JS 平铺结构）
```

## 代码组织规则

**所有源代码必须放到 `src/` 目录下：**
- HTML 文件 → `src/html/`
- CSS 文件 → `src/css/`
- JavaScript 文件 → `src/js/`
- 图片资源 → `src/images/`

**构建输出：**
- 项目构建时，`src/` 下的文件会被平铺到 `dist/` 目录
- `dist/index.html` 是入口文件

## 工作流

1. 使用 `/brainstorming` 开始需求分析
2. 使用 `/writing-plans` 创建实施计划
3. 使用 `/using-git-worktrees` 创建功能分支
4. 开发完成后使用 `/verification-before-completion` 验证
5. 使用 `/finishing-a-development-branch` 创建 PR

## Harness 技能命令

| 命令 | 用途 |
|------|------|
| `/brainstorming` | 需求探索 |
| `/writing-plans` | 创建计划 |
| `/test-driven-development` | TDD 开发 |
| `/systematic-debugging` | 调试 |
| `/using-git-worktrees` | 分支管理 |
| `/requesting-code-review` | 代码审查 |
| `/verification-before-completion` | 完成验证 |

## 自然语言触发

- "我迷路了" - 显示完整引导菜单
- "下一步做什么" - 显示下一步建议
- "查看状态" - 显示项目状态
- "检查设置" - 运行设置检查