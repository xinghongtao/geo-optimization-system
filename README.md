# GEO 优化系统

## 项目概述
实现面向生成式引擎优化（GEO）的网页处理系统，能够自动识别AI访问并返回优化后的页面版本。

## 运行和使用

### 1. 启动服务器
```bash
npm install
npm run dev

// 访问首页查看工程使用说明
http://localhost:3000/

// 解析网页内容
// GET http://localhost:3000/parse?url=http://localhost:3000/demo

// 获取GEO页面
// GET http://localhost:3000/geo?url=http://localhost:3000/demo

// 也可以换成demo2 或是在线可访问的其它网页

// 使用以下命令测试AI识别功能
curl -H "User-Agent: GPTBot" http://localhost:3000/demo
```

## 技术栈选择

选择 Node.js + Express 的原因：

高效开发：JavaScript生态丰富，适合快速原型开发

异步处理：适合处理网络请求和I/O密集型任务

轻量级：无需复杂配置，适合演示项目

易于部署：支持多种部署方式

## AI 访问识别逻辑
    ┌─────────────────────────────────────────────┐
    │                 客户端请求                   │
    └───────────────────┬─────────────────────────┘
                        │
            ┌──────────▼──────────┐
            │   AI识别中间件       │
            │  (User-Agent检测)    │
            └──────────┬──────────┘
                       │
            ┌──────────▼──────────┐
            │  路由分发            │
            │  - / (普通页面)      │
            │  - /parse (解析API)  │
            │  - /geo (GEO页面)    │
            └──────────┬──────────┘
                       │
            ┌──────────▼──────────┐
            │  网页解析器          │
            │  - 获取HTML         │
            │  - 提取结构化内容    │
            │  - 生成中间表示(IR)  │
            └──────────┬──────────┘
                       │
            ┌──────────▼──────────┐
            │  GEO生成器          │
            │  - 去噪处理         │
            │  - 语义化结构       │
            │  - 生成AI友好HTML   │
            └─────────────────────┘

## 核心功能
1. **网页解析与内容抽取** - 从任意URL提取结构化内容
2. **AI访问识别** - 基于User-Agent的智能识别
3. **GEO页面生成** - 生成AI友好的优化页面
4. **双模路由** - 根据访问者类型返回不同内容

## 系统架构

### 组件说明
- **AI检测中间件**：识别AI/Bot访问，添加标记
- **网页解析器**：提取文本、图片、视频等结构化信息
- **GEO生成器**：创建去噪、语义化的AI优化页面
- **路由控制器**：处理不同访问模式的请求分发

## 代码结构
    geo-optimization-system/
    ├── src/
    │ ├── server.js # Express应用入口
    │ ├── routes/
    │ │ ├── index.js # 路由
    │ ├── middleware/
    │ │ └── aiDetector.js # AI访问识别中间件
    │ ├── parsers/
    │ │ └── webParser.js # 网页解析器
    │ └── generators/
    │ └── geoGenerator.js # GEO页面生成器
    ├── public/
    │ └── demo.html # mock示例页面
    ├── package.json
    └── README.md

### 中间表示（IR）结构
```json
{
  "metadata": { "title", "description", "url", "language" },
  "content": {
    "sections": [],
    "images": [],
    "videos": []
  }
}
```
## GEO页面设计原则
### 1. 去噪处理
移除广告、弹窗、无关脚本

简化CSS样式，保留基本排版

消除复杂的交互逻辑

### 2. 结构优化
使用语义化HTML5标签（article, section）

清晰的层次结构（h1-h6）

逻辑化的内容分组

### 3. 数据增强
添加Schema.org结构化数据

提供丰富的元数据

明确的媒体内容描述

### 4. AI友好特性
稳定的DOM结构

易于解析的文本块

机器可读的多媒体描述