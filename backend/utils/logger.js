const levels = ['debug', 'info', 'warn', 'error'];

function formatMessage(level, message, meta) {
  const timestamp = new Date().toISOString();
  const metaString = meta ? ` ${JSON.stringify(meta)}` : '';
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${metaString}`;
}

function log(level, message, meta) {
  if (!levels.includes(level)) {
    throw new Error(`Unknown log level: ${level}`);
  }
  const output = formatMessage(level, message, meta);
  if (level === 'error') {
    console.error(output);
    return;
  }
  console.log(output);
}

module.exports = {
  debug: (message, meta) => log('debug', message, meta),
  info: (message, meta) => log('info', message, meta),
  warn: (message, meta) => log('warn', message, meta),
  error: (message, meta) => log('error', message, meta),
};
