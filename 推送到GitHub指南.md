# 如何推送代码到 GitHub - 详细步骤

## 📋 完整步骤指南

---

## 步骤1：注册 GitHub 账号

如果还没有 GitHub 账号：

1. 访问 https://github.com
2. 点击右上角的 "Sign up"
3. 填写信息：
   - Email address：你的邮箱
   - Password：设置密码
   - Username：用户名（建议用英文名）
4. 点击 "Create account"
5. 验证邮箱（检查邮箱收到的验证邮件）

---

## 步骤2：创建 GitHub 仓库

1. 登录 GitHub 后，点击右上角的 "+" 号
2. 选择 "New repository"
3. 填写仓库信息：
   - **Repository name**：`ai-tools-platform`（或你喜欢的名字）
   - **Description**（可选）：AI工具集合平台
   - **Public / Private**：选择 Public（公开）或 Private（私有）
   - **不要勾选** "Add a README file"
   - **不要勾选** "Add .gitignore"
   - **不要勾选** "Choose a license"
4. 点击 "Create repository"

创建后，你会看到一个页面显示仓库地址，类似：
```
https://github.com/你的用户名/ai-tools-platform.git
```

复制这个地址，待会儿会用到。

---

## 步骤3：配置 Git 用户信息

在终端运行以下命令（只需配置一次）：

```bash
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱@example.com"
```

例如：
```bash
git config --global user.name "zhangsan"
git config --global user.email "zhangsan@gmail.com"
```

---

## 步骤4：进入项目目录

```bash
cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform
```

---

## 步骤5：初始化 Git 仓库

```bash
git init
```

这个命令会在项目目录创建一个 `.git` 文件夹，用于管理版本控制。

---

## 步骤6：添加所有文件到暂存区

```bash
git add .
```

这会把项目中的所有文件添加到暂存区。

---

## 步骤7：提交代码

```bash
git commit -m "首次提交"
```

这会创建第一个提交记录，说明是"首次提交"。

你可以用更详细的说明，例如：
```bash
git commit -m "初始化AI工具平台项目"
```

---

## 步骤8：连接到 GitHub 仓库

使用你在步骤2中复制的仓库地址：

```bash
git remote add origin https://github.com/你的用户名/ai-tools-platform.git
```

例如，如果你的用户名是 `zhangsan`：
```bash
git remote add origin https://github.com/zhangsan/ai-tools-platform.git
```

---

## 步骤9：推送代码到 GitHub

```bash
git branch -M main
```

这会将当前分支重命名为 `main`（GitHub 的默认分支名）。

然后推送代码：
```bash
git push -u origin main
```

---

## 步骤10：输入 GitHub 凭证

如果你是第一次推送，Git 会提示输入用户名和密码：

**方式1：使用 GitHub Token（推荐）**
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 点击 "Generate token"
5. 复制生成的 token
6. 在 Git 中输入：
   - Username：你的 GitHub 用户名
   - Password：粘贴 token（注意：token 不会显示，直接粘贴回车）

**方式2：使用 GitHub CLI**
```bash
# 安装 GitHub CLI
brew install gh  # macOS

# 登录
gh auth login

# 然后再次推送
git push -u origin main
```

---

## 🎉 完成！

推送成功后，你会看到类似这样的输出：
```
Enumerating objects: 2480, done.
Counting objects: 100% (2480/2480), done.
Delta compression using up to 4 threads.
Compressing objects: 100% (2480/2480), done.
Writing objects: 100% (2480/2480), 657.92 KiB | 2.45 MiB/s, done.
Total 2480 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/你的用户名/ai-tools-platform.git
 * [new branch]      main -> main
```

现在刷新你的 GitHub 仓库页面，就能看到所有代码了！

---

## 📝 完整命令总结

把以下命令复制到终端，按顺序执行：

```bash
# 1. 进入项目目录
cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform

# 2. 初始化 Git 仓库
git init

# 3. 添加所有文件
git add .

# 4. 提交代码
git commit -m "首次提交"

# 5. 连接到 GitHub 仓库（替换成你的仓库地址）
git remote add origin https://github.com/你的用户名/ai-tools-platform.git

# 6. 设置分支名为 main
git branch -M main

# 7. 推送到 GitHub
git push -u origin main
```

---

## 🔧 之后如何更新代码？

当你修改了代码后，可以这样推送更新：

```bash
# 1. 查看修改了哪些文件
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "添加新功能"  # 这里写修改说明

# 4. 推送到 GitHub
git push
```

---

## 💡 常用 Git 命令

| 命令 | 说明 |
|------|------|
| `git status` | 查看当前状态 |
| `git add 文件名` | 添加指定文件 |
| `git add .` | 添加所有修改的文件 |
| `git commit -m "说明"` | 提交修改 |
| `git push` | 推送到远程仓库 |
| `git pull` | 从远程仓库拉取更新 |
| `git log` | 查看提交历史 |
| `git branch` | 查看所有分支 |
| `git checkout -b 新分支名` | 创建新分支 |

---

## ❓ 常见问题

### Q1: 推送时提示 "refusing to merge unrelated histories"
**A:** 使用强制推送：
```bash
git push -u origin main --force
```

### Q2: 忘记提交了怎么办？
**A:** 可以修改上一次提交：
```bash
git add .
git commit --amend -m "新的提交说明"
```

### Q3: 想撤销某个文件的修改
**A:** 使用：
```bash
git checkout -- 文件名
```

### Q4: 想查看某个文件的修改历史
**A:** 使用：
```bash
git log 文件名
```

### Q5: 想查看两个版本的区别
**A:** 使用：
```bash
git diff 版本1 版本2
```

---

## 🎯 推荐工作流程

### 第一次推送
1. 初始化 Git 仓库
2. 提交代码
3. 连接到 GitHub
4. 推送代码

### 日常开发
1. 修改代码
2. `git add .`
3. `git commit -m "说明"`
4. `git push`

### 团队协作
1. `git pull` - 先拉取最新代码
2. 修改代码
3. `git add .`
4. `git commit -m "说明"`
5. `git push`

---

## 📊 .gitignore 文件（可选）

如果你想忽略某些文件，可以创建 `.gitignore` 文件：

在项目根目录创建 `.gitignore` 文件，内容如下：

```gitignore
# 依赖
node_modules/

# 构建产物
dist/
build/

# 环境变量
.env
.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# 日志
*.log

# 系统文件
.DS_Store
Thumbs.db
```

这样可以避免上传不必要的文件。

---

## 🚀 推送到 GitHub 后，接下来做什么？

1. **在 Vercel 部署**
   - 访问 https://vercel.com
   - 导入你的 GitHub 仓库
   - 自动部署

2. **配置 GitHub Pages（可选）**
   - 仓库设置 → Pages
   - 启用 GitHub Pages

3. **设置仓库信息**
   - 添加 README.md
   - 添加 LICENSE
   - 添加项目描述

---

## 💪 现在就开始吧！

按照上面的步骤，你就能成功把代码推送到 GitHub 了！

**记住关键步骤：**
1. 注册 GitHub 并创建仓库
2. `git init` 初始化
3. `git add .` 添加文件
4. `git commit -m "说明"` 提交
5. `git push` 推送

有疑问随时问我！
