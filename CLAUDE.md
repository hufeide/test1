# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## 项目概述

Harness 技能示例项目

## 技术栈

- HTML5
- CSS3
## 运行方式

### 运行方式

1. **直接打开**：在浏览器中打开 `index.html` 文件
2. **使用本地服务器**：
   ```bash
   python -m http.server 8000
   ```

3. **访问**：打开浏览器访问 `http://localhost:8000`
## 项目结构

```
├── config/          # 项目配置
├── docs/            # 文档
│   ├── plans/       # 计划文档
│   └── decisions/   # 决策记录
├── scripts/         # 工具脚本
├── src/             # 源代码
│   ├── html/        # HTML 文件
│   ├── css/         # CSS 样式文件
│   ├── js/          # JavaScript 文件
│   └── images/      # 图片资源
├── tests/           # 测试文件
└── index.html       # 入口文件
```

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
