const express = require('express');
const aiDetector = require('./middleware/aiDetector');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(aiDetector); // AI检测中间件

// 路由
app.use('/', routes);

// 示例页面
app.get('/demo', (req, res) => {
  res.sendFile(__dirname + '/public/demo.html');
});

app.get('/demo2', (req, res) => {
  res.sendFile(__dirname + '/public/demo2.html');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Demo page: http://localhost:${PORT}/demo`);
  console.log(`Try AI access: curl -H "User-Agent: GPTBot" http://localhost:${PORT}/demo`);
});