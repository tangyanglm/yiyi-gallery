# 一铱画廊 - Cloudflare 部署指南

## 项目架构
- **前端托管**：Cloudflare Pages
- **后端接口**：Pages Functions
- **文件存储**：Cloudflare R2
- **元数据存储**：Cloudflare KV

---

## 部署步骤

### 1. 创建 Cloudflare 账户
访问 https://dash.cloudflare.com 注册并登录

### 2. 创建 R2 存储桶
1. 进入 Cloudflare 控制台 → R2
2. 点击「创建存储桶」
3. 名称设置为：`tyyimages`
4. 选择区域：选择离你最近的区域
5. 点击「创建存储桶」

### 3. 配置 R2 自定义域名
1. 在 R2 存储桶页面 → 「设置」→ 「公共访问」
2. 点击「连接自定义域名」
3. 输入域名：`imgs.tangyiyi.dpdns.org`
4. 按照提示完成 DNS 配置

### 4. 创建 KV 命名空间
1. 进入 Cloudflare 控制台 → Workers & Pages → KV
2. 点击「创建命名空间」
3. 名称设置为：`yiyi-gallery-kv`
4. 点击「创建」
5. 复制命名空间的 ID，填入 `wrangler.toml` 的 `id` 字段

### 5. 创建 R2 API 令牌
1. 进入 Cloudflare 控制台 → R2 → 「管理 R2 API 令牌」
2. 点击「创建 API 令牌」
3. 权限选择：「对象读写」
4. 选择存储桶：`tyyimages`
5. 点击「创建令牌」
6. 保存生成的 `Access Key ID` 和 `Secret Access Key`

### 6. 配置 wrangler.toml
编辑项目根目录的 `wrangler.toml` 文件：
```toml
name = "yiyi-gallery"
compatibility_date = "2024-04-01"

[[r2_buckets]]
binding = "R2_BUCKET"
bucket_name = "tyyimages"

[[kv_namespaces]]
binding = "KV_STORE"
id = "你的 KV 命名空间 ID"
preview_id = "你的 KV 命名空间 ID"
```

### 7. 部署到 Cloudflare Pages
1. 将代码推送到 GitHub 仓库
2. 进入 Cloudflare 控制台 → Workers & Pages → Create application → Pages
3. 选择「连接到 Git」
4. 选择你的 GitHub 仓库
5. 项目设置：
   - 构建命令：留空
   - 构建输出目录：留空
6. 在「环境变量」或「绑定」部分：
   - 添加 R2 绑定：名称 `R2_BUCKET`，选择 `tyyimages` 存储桶
   - 添加 KV 绑定：名称 `KV_STORE`，选择 `yiyi-gallery-kv` 命名空间
7. 点击「保存并部署」

---

## KV 存储结构

### 图片数据
- **Key 格式**：`image:{id}`
- **Value 格式**：JSON
```json
{
  "id": "1775381150022-6d7x7q",
  "title": "作品标题",
  "description": "作品描述",
  "imageUrl": "https://imgs.tangyiyi.dpdns.org/1775381150022-6d7x7q.png",
  "tags": ["landscape", "nature"],
  "type": "artwork",
  "uploadTime": 1775381150022,
  "views": 10
}
```

### 作品列表
- **Key**：`artworks`
- **Value**：JSON 数组 `["id1", "id2", ...]`

### 绘本列表
- **Key**：`books`
- **Value**：JSON 数组 `["id1", "id2", ...]`

---

## API 接口说明

### 1. 上传图片
- **URL**：`POST /api/upload`
- **Content-Type**：`multipart/form-data`
- **参数**：
  - `file`：图片文件
  - `title`：标题
  - `description`：描述
  - `tags`：标签数组（JSON 字符串）
  - `type`：类型（`artwork` 或 `book`）
- **响应**：
```json
{
  "success": true,
  "data": {
    "id": "...",
    "title": "...",
    "imageUrl": "...",
    ...
  }
}
```

### 2. 获取图片列表
- **URL**：`GET /api/list`
- **查询参数**：
  - `type`：类型（`artwork`、`book`、`all`）
  - `tag`：标签筛选（可选）
  - `search`：搜索关键词（可选）
- **响应**：
```json
{
  "success": true,
  "data": [
    { "id": "...", "title": "...", ... },
    ...
  ]
}
```

### 3. 增加访问量
- **URL**：`POST /api/view`
- **Content-Type**：`application/json`
- **参数**：
```json
{
  "id": "图片ID"
}
```
- **响应**：
```json
{
  "success": true,
  "views": 11
}
```

---

## 本地开发

### 安装 Wrangler CLI
```bash
npm install -g wrangler
```

### 登录 Cloudflare
```bash
wrangler login
```

### 本地预览
```bash
wrangler pages dev .
```

---

## 注意事项

1. **CORS 配置**：确保 R2 存储桶的 CORS 配置允许来自你的 Pages 域名的请求
2. **图片访问**：确保 R2 自定义域名已正确配置并可访问
3. **KV 命名空间**：在部署前确保 KV 命名空间已创建并正确绑定
4. **环境变量**：在 Pages 项目设置中正确配置 R2 和 KV 绑定

---

## 前端切换说明

当前端 `Storage.USE_API` 设置为 `true` 时，会使用 Cloudflare API；设置为 `false` 时，会回退到本地存储模式。

修改位置：`js/storage.js` 第 4 行
```javascript
USE_API: true,  // 使用 Cloudflare API
// 或
USE_API: false, // 使用本地存储
```