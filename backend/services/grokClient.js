const axios = require('axios');
const logger = require('../utils/logger');

const DEFAULT_BASE_URL = 'https://api.x.ai/v1';

class GrokClient {
  constructor({ apiKey, baseUrl } = {}) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl || DEFAULT_BASE_URL;
  }

  hasApiKey() {
    return Boolean(this.apiKey);
  }

  async generate({ systemPrompt, userPrompt, model = 'grok-2', temperature = 0.7 }) {
    if (!this.apiKey) {
      logger.warn('Grok API key missing. Returning stubbed response.', { model });
      return {
        content: 'Grok API key missing. Stub response: provide GROK_API_KEY to enable live calls.',
        raw: null,
      };
    }

    const url = `${this.baseUrl}/chat/completions`;
    const payload = {
      model,
      temperature,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    const choice = response.data?.choices?.[0]?.message?.content;
    return {
      content: choice || 'No response content returned by Grok API.',
      raw: response.data,
    };
  }
}

module.exports = GrokClient;
