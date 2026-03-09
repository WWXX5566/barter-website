# 🔄 以物换物平台

一个基于卡片式扁平化设计的闲置物品交换网站。

## 功能特性

- 🎨 **卡片式扁平化设计** - 美观现代的UI界面
- 📱 **响应式布局** - 适配所有设备屏幕
- 💎 **积分系统** - 用户通过发布物品获得积分
- 📸 **图片预览** - 支持上传和预览物品图片
- 🔍 **筛选搜索** - 按分类、积分范围、关键词筛选
- 🛠️ **本地存储** - 数据保存在浏览器本地
- 🌐 **无需后端** - 纯前端实现，部署简单

## 快速部署

### 方法一：GitHub Pages（推荐）
1. 创建GitHub仓库
2. 上传所有文件到仓库
3. 进入仓库 Settings → Pages
4. 选择 main branch 作为源
5. 访问：`https://[您的用户名].github.io/[仓库名]`

### 方法二：Netlify
1. 访问 https://app.netlify.com/
2. 拖拽 `barter-website` 文件夹到上传区域
3. 获得 `your-site-name.netlify.app` 网址

### 方法三：Vercel
1. 安装 Vercel CLI: `npm i -g vercel`
2. 部署: `vercel --prod`
3. 获得 `.vercel.app` 网址

## 使用方法

1. **浏览物品** - 查看其他用户发布的闲置物品
2. **发布物品** - 填写表单发布您的闲置物品
3. **获得积分** - 发布物品后获得积分
4. **交换物品** - 使用积分兑换喜欢的物品
5. **管理物品** - 在"我的物品"中管理已发布的物品

## 文件说明

- `index.html` - 主页面
- `styles.css` - 样式文件
- `script.js` - JavaScript逻辑
- `server.js` - 本地服务器
- `vercel.json` - Vercel部署配置

## 技术栈

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables)
- JavaScript (ES6+)
- LocalStorage API
- 响应式设计

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 许可证

MIT