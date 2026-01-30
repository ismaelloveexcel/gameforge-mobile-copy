const logger = require('../utils/logger');

async function marketResearchAgent({ grokClient, input }) {
  const systemPrompt = 'You are Grok acting as a market research analyst for mobile games.';
  const userPrompt = `Research market trends for: ${input.focus}. Provide 5 trends and 5 underserved niches.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.6,
  });

  logger.info('Market research completed.');

  return {
    trends: response.content,
    raw: response.raw,
  };
}

module.exports = marketResearchAgent;
