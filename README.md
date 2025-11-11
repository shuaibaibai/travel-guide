# 安吉-良渚周末旅行攻略

这是一个为周末两天一夜旅行（嘉兴海宁 → 湖州安吉 → 杭州良渚 → 嘉兴海宁）制作的详细旅行攻略网页。

## 功能特点

- **详细行程安排**：包含两天的具体时间安排、景点推荐和美食介绍
- **天气状况**：显示目的地的天气预测和出行建议
- **互动地图**：使用高德地图展示行程路线和景点位置
- **景点卡片**：美观的景点展示卡片，包含图片和详细信息
- **美食推荐**：当地特色美食介绍
- **实用贴士**：交通、紧急电话等实用信息
- **响应式设计**：适配不同设备屏幕
- **打印友好**：支持高质量打印输出

## 如何查看

1. 直接打开 `index.html` 文件即可在浏览器中查看
2. 为了获得更好的地图体验，建议在 `index.html` 文件中替换 `YOUR_AMAP_KEY` 为您自己的高德地图API密钥

## 文件结构

- `index.html` - 主要HTML文件，包含所有内容结构
- `style.css` - 样式文件，定义网页的外观
- `script.js` - JavaScript文件，处理地图初始化和交互
- `README.md` - 说明文件

## 云平台部署指南

### 1. GitHub Pages (免费)

**优点**：免费、简单、无需信用卡

**步骤**：

1. 注册或登录 [GitHub](https://github.com)
2. 创建一个新的仓库（仓库名可以是 `travel-guide`）
3. 克隆仓库到本地：`git clone https://github.com/yourusername/travel-guide.git`
4. 将所有项目文件复制到克隆的仓库中
5. 提交并推送更改：
   ```
   git add .
   git commit -m "Add travel guide files"
   git push origin main
   ```
6. 在仓库设置中，找到 "GitHub Pages" 部分
7. 选择 "main" 分支作为发布源，然后点击 "Save"
8. 几分钟后，您的网站将可以通过 `https://yourusername.github.io/travel-guide` 访问

### 2. Vercel (免费)

**优点**：部署速度快、支持自定义域名、自动HTTPS

**步骤**：

1. 注册或登录 [Vercel](https://vercel.com)
2. 点击 "New Project"
3. 选择 "Import Git Repository" 并连接您的GitHub账户
4. 选择您的旅行指南仓库
5. 点击 "Deploy" 按钮
6. 部署完成后，您将获得一个类似 `travel-guide.vercel.app` 的URL

### 3. Netlify (免费)

**优点**：免费、支持自定义域名、部署预览

**步骤**：

1. 注册或登录 [Netlify](https://www.netlify.com)
2. 点击 "New site from Git"
3. 选择 "GitHub" 并授权访问您的仓库
4. 选择您的旅行指南仓库
5. 保持默认设置，点击 "Deploy site"
6. 部署完成后，您将获得一个类似 `travel-guide.netlify.app` 的URL

### 4. Gitee Pages (国内访问快)

**优点**：国内访问速度快、免费、操作简单

**步骤**：

1. 注册或登录 [Gitee](https://gitee.com)
2. 创建一个新的仓库（建议仓库名：`travel-guide`）
3. 进入 `d:\myAI\travel-guide` 目录
4. 初始化Git仓库并上传文件：
   ```bash
   # 初始化Git仓库
   git init

   # 添加远程仓库（请将yourusername替换为您的Gitee用户名）
   git remote add origin https://gitee.com/yourusername/travel-guide.git

   # 添加所有文件
   git add .

   # 提交更改
   git config --global user.email "your@email.com"
   git config --global user.name "Your Name"
   git commit -m "初始化旅行攻略项目"

   # 推送到Gitee
   git push -u origin master
   ```

**找不到Gitee Pages选项的解决方案**：

如果您在Gitee仓库服务中只看到了"gitee scan"而没有Gitee Pages选项，请尝试以下方法：

#### 方法一：标准路径

1. 进入您的Gitee仓库页面
2. 点击顶部导航栏中的"服务"下拉菜单
3. 查找并点击"Gitee Pages"

#### 方法二：新版Gitee界面

1. 进入您的Gitee仓库页面
2. 点击右侧的"管理"按钮
3. 在左侧导航菜单中查找"网站服务"
4. 点击"Gitee Pages"

#### 方法三：直接访问URL

如果以上方法都找不到，您可以尝试直接访问Gitee Pages配置页面：

```
https://gitee.com/yourusername/仓库名/pages
```

（将URL中的用户名和仓库名替换为您实际的信息）

#### 配置步骤：

1. 选择分支为"master"
2. 选择目录为"根目录"
3. 点击"启动服务"
4. 稍等片刻，您将获得一个类似 `https://yourusername.gitee.io/travel-guide` 的访问地址

### 5. 本地预览方案

如果您暂时无法使用在线托管服务，可以使用以下方法在本地预览网站：

1. **使用浏览器直接打开**：

   - 在文件管理器中找到 `index.html`文件
   - 双击打开，浏览器会直接加载并显示网站
2. **使用VS Code的Live Server插件**：

   - 在VS Code中安装Live Server插件
   - 打开项目文件夹
   - 右键点击 `index.html`文件，选择"Open with Live Server"
3. **使用Python简易服务器**：

   - 打开命令行工具
   - 导航到项目文件夹
   - 运行命令：
     - Python 2.x: `python -m SimpleHTTPServer 8000`
     - Python 3.x: `python -m http.server 8000`
   - 在浏览器中访问 `http://localhost:8000`

### 6. 腾讯云COS + CDN (国内访问快)

**优点**：国内访问速度快、稳定性好

**步骤**：

1. 注册或登录 [腾讯云](https://cloud.tencent.com)
2. 开通对象存储(COS)服务
3. 创建一个存储桶，设置为 "公有读私有写"
4. 上传所有项目文件到存储桶
5. 在存储桶配置中开启 "静态网站" 功能
6. 复制生成的访问域名即可访问网站

## 地图使用说明

网页中集成了高德地图，显示了完整的旅行路线和所有相关地点。地图上包含：

- 起点/终点（嘉兴海宁）
- 目的地（湖州安吉、杭州良渚）
- 各景点位置
- 完整行程路线
- 交互式标记点和信息窗口

点击地图上的标记点可以查看详细信息。

## 打印攻略

网页设计为打印友好，可以直接通过浏览器的打印功能生成高质量的纸质攻略。打印时会自动隐藏地图部分，优化文本和图片排版。
