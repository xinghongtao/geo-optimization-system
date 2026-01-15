const express = require('express');
const router = express.Router();
const WebParser = require('../parser/webParser');
const GEOGenerator = require('../generator/geoGenerator');

const parser = new WebParser();
const generator = new GEOGenerator();

// 解析API接口
router.get('/parse', async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) {
      return res.status(400).json({ error: '缺少URL参数' });
    }
    
    const ir = await parser.parse(url);
    res.json({
      success: true,
      data: ir,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GEO页面
router.get('/geo', async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) {
      // 如果没有提供URL，使用示例页面
      const exampleIR = {
        metadata: {
          title: "示例页面 - AI优化版本",
          description: "这是一个GEO优化页面的示例",
          url: "http://localhost:3000/demo",
          language: "zh-CN"
        },
        content: {
          sections: [
            {
              title: "欢迎使用GEO系统",
              paragraphs: [
                "这是一个面向AI优化的页面版本，专为LLM、智能体和搜索引擎设计。",
                "页面移除了不必要的样式和交互元素，专注于内容的结构化表示。"
              ],
              lists: []
            },
            {
              title: "主要特性",
              paragraphs: [],
              lists: [{
                type: "ul",
                items: [
                  "清晰的内容结构",
                  "语义化的HTML标签",
                  "结构化数据标记",
                  "多媒体内容标注"
                ]
              }]
            }
          ],
          images: [
            {
              src: "https://via.placeholder.com/800x400.png?text=AI+Optimized+Image",
              alt: "示例图片",
              caption: "这是一个为AI优化的图片示例"
            }
          ],
          videos: []
        }
      };
      
      const html = generator.generateFromIR(exampleIR);
      res.send(html);
      return;
    }
    
    const ir = await parser.parse(url);
    const html = generator.generateFromIR(ir);
    res.send(html);
  } catch (error) {
    res.status(500).send(`
      <html>
        <body>
          <h1>生成GEO页面时出错</h1>
          <p>${error.message}</p>
          <a href="/demo">返回示例页面</a>
        </body>
      </html>
    `);
  }
});

// 主页
router.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>GEO优化系统</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            .card { border: 1px solid #ddd; padding: 20px; margin: 20px 0; border-radius: 8px; }
            .ai-badge { background: #4CAF50; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8em; }
        </style>
    </head>
    <body>
        <h1>GEO优化系统</h1>
        <p>这是一个为AI和生成式引擎优化的网页处理系统。</p>
        
        <div class="card">
            <h2>功能演示</h2>
            <p><a href="/demo">访问示例页面</a></p>
            <p>使用AI User-Agent访问会自动重定向到GEO优化版本。</p>
        </div>
        
        <div class="card">
            <h2>API接口</h2>
            <h3>解析网页内容</h3>
            <code>GET /parse?url=https://example.com</code>
            
            <h3>获取GEO页面</h3>
            <code>GET /geo?url=https://example.com</code>
        </div>
        
        <div class="card">
            <h2>测试AI访问</h2>
            <p>使用以下命令测试AI识别功能：</p>
            <code>
            curl -H "User-Agent: GPTBot" http://localhost:3000/demo
            </code>
        </div>
    </body>
    </html>
  `);
});

module.exports = router;