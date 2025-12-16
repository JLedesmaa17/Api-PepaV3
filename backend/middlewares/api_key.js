const validApiKey = process.env.API_KEY;

function apiKeyAuth(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({ error: 'API key faltante' });
  }

  if (apiKey !== validApiKey) {
    return res.status(401).json({ error: 'API key inválida' });
  }

  next();
}

module.exports = apiKeyAuth;
