# AI工具合集平台

一个功能齐全的AI工具合集Web应用，基于React + TypeScript + Tailwind CSS构建。

## 功能特性

### 系统管理
- **服务器管理**：实时监控服务器状态和性能
- **用户注册**：快速注册新用户账户
- **充值中心**：便捷的充值和支付服务

### AI功能
- **AI对话**：智能聊天机器人问答系统
- **AI图像生成**：文字描述生成精美图片
- **AI文本处理**：文本生成、翻译和优化
- **AI音频处理**：语音转文字和文字转语音
- **AI代码辅助**：智能代码生成和审查
- **AI数据分析**：智能数据可视化分析
- **AI办公效率**：提升办公效率的AI工具
- **AI创意工具**：音乐、视频和创意生成

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **UI组件库**: Ant Design 5.x
- **样式框架**: Tailwind CSS 3.x
- **路由**: React Router 6.x
- **数据可视化**: Recharts
- **图标**: Lucide React

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 项目结构

```
ai-tools-platform/
├── src/
│   ├── components/
│   │   ├── common/          # 通用组件
│   │   │   ├── MainLayout.tsx
│   │   │   └── Navigation.tsx
│   │   └── server/          # 服务器相关组件
│   ├── pages/               # 页面组件
│   │   ├── HomePage.tsx     # 首页
│   │   ├── ServerPage.tsx   # 服务器管理
│   │   ├── RegisterPage.tsx # 用户注册
│   │   ├── RechargePage.tsx # 充值中心
│   │   ├── AIChatPage.tsx   # AI对话
│   │   ├── AIImagePage.tsx  # AI图像生成
│   │   ├── AITextPage.tsx   # AI文本处理
│   │   ├── AIAudioPage.tsx  # AI音频处理
│   │   ├── AICodePage.tsx   # AI代码辅助
│   │   ├── AIDataPage.tsx   # AI数据分析
│   │   ├── AIOfficePage.tsx # AI办公效率
│   │   └── AICreativePage.tsx # AI创意工具
│   ├── data/
│   │   └── mockData.ts      # 模拟数据
│   ├── types/
│   │   └── index.ts         # TypeScript类型定义
│   ├── utils/
│   │   ├── validation.ts    # 验证工具
│   │   └── formatter.ts     # 格式化工具
│   ├── App.tsx              # 应用主组件
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── index.html               # HTML模板
├── vite.config.ts           # Vite配置
├── tailwind.config.js       # Tailwind配置
└── package.json             # 项目配置
```

## 主要特性

### 可视化交互
- 实时数据图表展示
- 流畅的动画效果
- 响应式设计
- 直观的用户界面

### AI功能
- 智能对话系统
- 图像生成与处理
- 文本处理与翻译
- 音频处理
- 代码辅助
- 数据分析与可视化

### 用户体验
- 现代简约设计
- 渐变色主题
- 卡片式布局
- 悬停交互效果

## 开发说明

### 添加新页面
1. 在 `src/pages/` 目录下创建新的页面组件
2. 在 `src/App.tsx` 中添加路由配置
3. 在 `src/components/common/Navigation.tsx` 中添加导航项

### 添加新功能
1. 在 `src/types/` 中定义数据类型
2. 在 `src/data/mockData.ts` 中添加模拟数据
3. 在相应的页面组件中实现功能逻辑

### 样式定制
- 使用 Tailwind CSS 类名进行样式定制
- 在 `tailwind.config.js` 中配置主题颜色
- 在 `src/index.css` 中添加全局样式

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License
