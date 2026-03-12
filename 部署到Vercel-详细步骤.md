# 如何将网页发布到线上 - 详细步骤

## 🎯 最简单的方法：使用 Vercel

Vercel 是全球最受欢迎的前端部署平台，完全免费，操作简单。

---

## 📝 完整部署步骤（图文指导）

### 方法一：使用命令行部署（最快）

#### 步骤 1：打开终端
```bash
cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform
```

#### 步骤 2：安装 Vercel CLI
```bash
npm install -g vercel
```

#### 步骤 3：登录 Vercel
```bash
vercel login
```
会打开浏览器，让你登录或注册账号（可以使用 GitHub 账号登录）

#### 步骤 4：部署网站
```bash
vercel
```

按照提示操作：
1. ? Set up and deploy "~/ai-tools-platform"? → 输入 `Y`
2. ? Which scope do you want to deploy to? → 选择你的用户名
3. ? Link to existing project? → 输入 `N`
4. ? What's your project's name? → 输入项目名（如：ai-tools-platform）
5. ? In which directory is your code located? → 直接回车（使用当前目录）
6. ? Want to modify these settings? → 输入 `N`

然后会自动开始部署，等待 1-2 分钟。

部署成功后，你会看到：
```
✅ Preview: https://ai-tools-platform.vercel.app
```

#### 步骤 5：正式发布
上面的只是预览版本，要正式发布，运行：
```bash
vercel --prod
```

现在你的网站就可以通过 `https://ai-tools-platform.vercel.app` 访问了！

---

### 方法二：使用网页界面部署（更直观）

#### 步骤 1：准备代码
确保项目在 GitHub 上。如果没有，先创建仓库：

```bash
cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "首次提交"

# 在 GitHub 创建新仓库后，推送代码
git remote add origin https://github.com/你的用户名/ai-tools-platform.git
git branch -M main
git push -u origin main
```

#### 步骤 2：注册 Vercel
1. 访问 https://vercel.com
2. 点击右上角 "Sign Up"
3. 使用 GitHub 账号登录（推荐）

#### 步骤 3：导入项目
1. 登录后，点击 "Add New Project"
2. 选择你的 GitHub 仓库
3. 点击 "Import"

#### 步骤 4：配置项目
在配置页面，确认以下设置：

- **Project Name**: ai-tools-platform（或你喜欢的名字）
- **Framework Preset**: Vite（会自动检测）
- **Build Command**: npm run build
- **Output Directory**: dist
- **Install Command**: npm install

确认后点击 "Deploy"

#### 步骤 5：等待部署
等待 1-2 分钟，部署成功后会显示：
```
Congratulations!
Your deployment is ready at:
https://ai-tools-platform.vercel.app
```

#### 步骤 6：测试网站
打开上面的链接，看看你的网站是否正常显示！

---

## 🎉 部署成功后做什么？

### 1. 测试所有功能
- [ ] 首页是否正常
- [ ] 所有导航链接是否工作
- [ ] 图片是否加载
- [ ] 移动端是否正常

### 2. 配置自定义域名（可选）
1. 在 Vercel 项目页面，点击 "Settings"
2. 点击 "Domains"
3. 输入你的域名（如：ai-tools.com）
4. 根据提示配置 DNS 记录：
   - A 记录：76.76.21.21
   - 或 CNAME：cname.vercel-dns.com
5. 等待 DNS 生效（10分钟 - 24小时）

### 3. 启用 Git 自动部署（推荐）
如果你使用了 GitHub 集成，之后每次推送代码都会自动重新部署！

```bash
# 修改代码后
git add .
git commit -m "更新功能"
git push
# Vercel 会自动部署
```

---

## 🆚 其他部署平台

### Netlify（同样推荐）

#### 部署步骤：
1. 访问 https://app.netlify.com
2. 注册账号
3. 拖拽 `dist` 文件夹到网页上
4. 等待部署完成

或在命令行：
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages（完全免费）

#### 部署步骤：
1. 在 GitHub 创建仓库
2. 进入 Settings → Pages
3. Source 选择：GitHub Actions
4. 创建 `.github/workflows/deploy.yml`：
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 💡 快速开始（推荐新手）

如果你是第一次部署，我推荐这样做：

### 最简单的方法（5分钟搞定）：

1. **注册 Vercel**
   - 访问 https://vercel.com
   - 用 GitHub 账号登录

2. **推送代码到 GitHub**
   ```bash
   cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform
   git init
   git add .
   git commit -m "Initial commit"
   # 在 GitHub 创建仓库后
   git remote add origin https://github.com/你的用户名/ai-tools-platform.git
   git push -u origin main
   ```

3. **在 Vercel 导入项目**
   - 点击 "Add New Project"
   - 选择你的仓库
   - 点击 "Import"
   - 点击 "Deploy"

4. **完成！**
   - 等待 1-2 分钟
   - 打开 Vercel 提供的链接

就这么简单！不需要任何服务器知识，完全免费！

---

## 📊 对比表

| 方案 | 难度 | 时间 | 费用 | 推荐度 |
|------|------|------|------|--------|
| Vercel CLI | ⭐⭐ | 5分钟 | 免费 | ⭐⭐⭐⭐ |
| Vercel Web | ⭐ | 10分钟 | 免费 | ⭐⭐⭐⭐⭐ |
| Netlify | ⭐⭐ | 10分钟 | 免费 | ⭐⭐⭐⭐ |
| GitHub Pages | ⭐⭐⭐ | 15分钟 | 免费 | ⭐⭐⭐ |
| 自己买服务器 | ⭐⭐⭐⭐⭐ | 2小时+ | ¥50+/月 | ⭐⭐ |

---

## ❓ 常见问题

### Q: 需要多少钱？
**A:** Vercel 免费套餐完全够用！只有带宽超限才收费，个人项目一般不会超。

### Q: 可以用自己的域名吗？
**A:** 可以！在 Vercel 控制台添加域名即可，还会自动配置 HTTPS。

### Q: 更新网站麻烦吗？
**A:** 完全不麻烦！推送代码到 GitHub，Vercel 自动部署。

### Q: 部署后页面打不开？
**A:** 检查控制台是否有错误，可能是构建失败或路由配置问题。

### Q: 支持中文吗？
**A:** 完全支持！你的网站有中文内容完全没问题。

---

## 🎯 现在就开始吧！

**推荐路径：**

1. 先用 Vercel Web 界面部署（最简单）
2. 测试网站功能
3. 配置自定义域名（如果需要）
4. 之后每次更新直接推送到 GitHub

**整个过程不需要花一分钱！**

---

## 📞 需要帮助？

- [Vercel 文档](https://vercel.com/docs)
- [Vercel 部署指南](https://vercel.com/docs/deployments/overview)
- [问题反馈](https://github.com/vercel/vercel/issues)

---

**现在就去部署你的第一个网站吧！** 🚀
