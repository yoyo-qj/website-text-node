// 引入 Express
const express = require('express');
const app = express();
const port = 3000;

// 👉 1. 定义路由（比原生 http 简单太多）
// 访问根路径时返回带样式的 HTML
app.get('/', (req, res) => {
  // 设置响应头（Express 会自动处理编码，无需手动加 charset=utf-8）
  res.setHeader('Content-Type', 'text/html');
  
  // 返回 HTML 内容
  const html = `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <title>Express 示例</title>
      <style>
        body { background: #f0f9ff; text-align: center; padding-top: 60px; }
        .card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); display: inline-block; }
        h1 { color: #165DFF; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1> hello wangwuyou！</h1>
        <p>点击下方有惊喜哦</p>
        <p><a href="/about">点我点我</a></p>
      </div>
    </body>
    </html>
  `;
  res.send(html);
});

// 访问 /about 路径时返回另一个页面
app.get('/about', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <title>关于我们</title>
      <style>body { background: #f0f9ff; text-align: center; padding-top: 60px; }</style>
    </head>
    <body>
      <h1>📝 爱你宝宝！</h1>
      <p>你的老公~</p>
      <p><a href="/">返回首页</a></p>
    </body>
    </html>
  `);
});

// 👉 2. 自动处理静态文件（HTML/CSS/JS/图片等）
// 把 public 文件夹设为静态资源目录
app.use(express.static('public'));

// 启动服务器
app.listen(port, () => {
  console.log(`Express 服务器运行在 http://localhost:${port}`);
});