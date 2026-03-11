const express = require('express');
const cors = require('cors');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3420;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function githubRequest(method, endpoint, token, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: endpoint,
      method: method,
      headers: {
        'Authorization': `token ${token}`,
        'User-Agent': 'GitSwipe/1.0',
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          if (res.statusCode >= 400) {
            reject({ status: res.statusCode, message: parsed.message || 'GitHub API error' });
          } else {
            resolve({ status: res.statusCode, data: parsed });
          }
        } catch (e) {
          resolve({ status: res.statusCode, data: {} });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

// Validate token and get user info
app.post('/api/auth', async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token required' });

  try {
    const result = await githubRequest('GET', '/user', token);
    res.json({ user: result.data });
  } catch (err) {
    res.status(401).json({ error: 'Invalid token. Make sure it has repo scope.' });
  }
});

// Fetch all repos (paginated)
app.post('/api/repos', async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token required' });

  try {
    let repos = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const result = await githubRequest(
        'GET',
        `/user/repos?per_page=100&page=${page}&sort=updated&affiliation=owner`,
        token
      );
      repos = repos.concat(result.data);
      hasMore = result.data.length === 100;
      page++;
    }

    res.json({ repos });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch repos' });
  }
});

// Make repo private
app.post('/api/repos/:owner/:repo/private', async (req, res) => {
  const { token } = req.body;
  const { owner, repo } = req.params;

  try {
    await githubRequest('PATCH', `/repos/${owner}/${repo}`, token, { private: true });
    res.json({ success: true, action: 'private' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Make repo public
app.post('/api/repos/:owner/:repo/public', async (req, res) => {
  const { token } = req.body;
  const { owner, repo } = req.params;

  try {
    await githubRequest('PATCH', `/repos/${owner}/${repo}`, token, { private: false });
    res.json({ success: true, action: 'public' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete repo
app.delete('/api/repos/:owner/:repo', async (req, res) => {
  const { token } = req.body;
  const { owner, repo } = req.params;

  try {
    await githubRequest('DELETE', `/repos/${owner}/${repo}`, token);
    res.json({ success: true, action: 'deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log('');
  console.log('  💘 GitSwipe');
  console.log('  ─────────────────────────────');
  console.log(`  Local:  ${url}`);
  console.log('');
  console.log('  Tired of swiping for matches?');
  console.log('  Swipe your GitHub instead.');
  console.log('');
  console.log('  Press Ctrl+C to stop.');
  console.log('');

  // Auto-open browser
  const { exec } = require('child_process');
  const openCmd = process.platform === 'darwin' ? 'open' :
                  process.platform === 'win32' ? 'start' : 'xdg-open';
  exec(`${openCmd} ${url}`);
});
