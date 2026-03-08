# 我的项目

一个基于 Harness 技能流程的现代化项目。

## 技术栈

- HTML5
- CSS3
- 响应式设计

## 项目结构

```
├── config/          # 项目配置
├── docs/            # 文档
│   ├── plans/       # 计划文档
│   └── decisions/   # 决策记录
├── scripts/         # 工具脚本
├── src/             # 源代码
│   ├── index.html   # 主页面
│   └── css/         # 样式文件
└── tests/           # 测试文件
```

## 运行方式

### 方式 1：直接打开
在浏览器中直接打开 `src/index.html` 文件。

### 方式 2：使用本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js
npx serve
```

然后打开浏览器访问 `http://localhost:8000`。

## 开发工作流

1. **需求探索** - 使用 `/brainstorming` 分析需求
2. **创建计划** - 使用 `/writing-plans` 制定实施计划
3. **分支管理** - 使用 `/using-git-worktrees` 创建功能分支
4. **代码开发** - 实现功能
5. **代码审查** - 使用 `/requesting-code-review` 审查代码
6. **验证完成** - 使用 `/verification-before-completion` 验证功能
7. **合并代码** - 使用 `/finishing-a-development-branch` 创建 PR

## 自然语言命令

只需说：
- "我迷路了" - 显示引导菜单
- "下一步做什么" - 显示下一步建议
- "检查设置" - 检查项目配置
- "查看状态" - 显示项目状态

## 开发指南

详见 `docs/GUIDE.md`。