const http = require('http');
const { URL } = require('url');
const GrokClient = require('./services/grokClient');
const { runPipeline, DEFAULT_PIPELINE } = require('./pipeline');
const runStore = require('./storage/runStore');
const logger = require('./utils/logger');

const port = process.env.BACKEND_PORT || 4000;

const grokClient = new GrokClient({
  apiKey: process.env.GROK_API_KEY,
  baseUrl: process.env.GROK_BASE_URL,
});

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 1e6) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!data) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(new Error('Invalid JSON'));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  const { pathname } = requestUrl;

  if (req.method === 'GET' && pathname === '/health') {
    sendJson(res, 200, { status: 'ok', grokConfigured: grokClient.hasApiKey() });
    return;
  }

  if (req.method === 'GET' && pathname === '/agents') {
    sendJson(res, 200, {
      pipeline: DEFAULT_PIPELINE,
      grokConfigured: grokClient.hasApiKey(),
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/pipeline/runs') {
    sendJson(res, 200, { runs: runStore.listRuns() });
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/pipeline/run/')) {
    const id = pathname.split('/').pop();
    const run = runStore.getRun(id);
    if (!run) {
      sendJson(res, 404, { error: 'Run not found' });
      return;
    }
    sendJson(res, 200, run);
    return;
  }

  if (req.method === 'POST' && pathname === '/pipeline/run') {
    try {
      const body = await parseBody(req);
      const input = body?.input || { focus: 'mobile game ideas' };
      const pipeline = body?.pipeline || DEFAULT_PIPELINE;
      const pauseAfter = body?.pauseAfter;

      const run = await runPipeline({ grokClient, input, pipeline, pauseAfter });
      sendJson(res, 200, run);
      return;
    } catch (error) {
      sendJson(res, 500, { error: error.message });
      return;
    }
  }

  if (req.method === 'POST' && pathname.startsWith('/pipeline/run/') && pathname.endsWith('/resume')) {
    try {
      const id = pathname.split('/')[3];
      const existingRun = runStore.getRun(id);
      if (!existingRun) {
        sendJson(res, 404, { error: 'Run not found' });
        return;
      }

      const body = await parseBody(req);
      const input = { ...existingRun.input, ...(body?.input || {}) };
      const pipeline = body?.pipeline || existingRun.pipeline || DEFAULT_PIPELINE;
      const pauseAfter = body?.pauseAfter;
      const approvals = body?.approvals || null;

      runStore.updateRun(id, {
        input,
        pipeline,
        approvals,
        status: 'running',
      });

      const run = await runPipeline({
        grokClient,
        input,
        pipeline,
        resumeRun: runStore.getRun(id),
        pauseAfter,
      });
      sendJson(res, 200, run);
      return;
    } catch (error) {
      sendJson(res, 500, { error: error.message });
      return;
    }
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(port, () => {
  logger.info(`Agent pipeline backend listening on port ${port}`);
});
