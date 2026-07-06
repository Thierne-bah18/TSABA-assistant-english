// Serverless function (runs on Vercel). The Anthropic API key never
// reaches the browser: it lives only in this file, read from an
// environment variable you set in the Vercel dashboard.

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const requiredCode = process.env.ACCESS_PASSWORD;
  if (requiredCode) {
    const providedCode = req.headers['x-access-code'];
    if (providedCode !== requiredCode) {
      res.status(401).json({ error: 'Invalid or missing access code' });
      return;
    }
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set on the server' });
    return;
  }

  try {
    const { system, messages, max_tokens } = req.body || {};

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5',
        max_tokens: max_tokens || 1000,
        system,
        messages
      })
    });

    const data = await anthropicRes.json();
    res.status(anthropicRes.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Unknown server error' });
  }
};
