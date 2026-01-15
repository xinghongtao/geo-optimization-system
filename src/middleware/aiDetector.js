const AI_USER_AGENTS = [
  'GPTBot', 'ChatGPT', 'Claude', 'Google-Extended',
  'cohere-ai', 'anthropic-ai', 'facebookbot',
  'googlebot', 'bingbot', 'ia_archiver'
];

function isAIAgent(userAgent) {
  if (!userAgent) return false;
  
  const ua = userAgent.toLowerCase();
  return AI_USER_AGENTS.some(aiAgent => 
    ua.includes(aiAgent.toLowerCase())
  );
}

module.exports = function aiDetector(req, res, next) {
  const userAgent = req.headers['user-agent'];
  const isAI = isAIAgent(userAgent);
  
  // 添加标志到请求对象
  req.isAIAgent = isAI;
  req.aiRedirectPath = '/geo'; // GEO页面路径
  
  // 如果是AI访问，重定向到GEO页面
  if (isAI && req.path === '/demo') {
    return res.redirect(`${req.aiRedirectPath}?url=${encodeURIComponent('http://localhost:3000/demo')}`);
  }
  
  // 查询参数覆盖（用于测试）
  if (req.query.view === 'ai') {
    req.isAIAgent = true;
  }
  
  next();
};