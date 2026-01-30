const logger = require('../utils/logger');

async function ideaFilterAgent({ grokClient, input, previousStage }) {
  const systemPrompt = 'You are Grok acting as a product strategist filtering game ideas.';
  const userPrompt = `Based on market research: ${previousStage.trends}.\nFilter for 3 highest potential ideas with score (0-10) and reasons. Focus: ${input.focus}.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.5,
  });

  logger.info('Idea filtering completed.');

  return {
    ideas: response.content,
    raw: response.raw,
  };
}

module.exports = ideaFilterAgent;
