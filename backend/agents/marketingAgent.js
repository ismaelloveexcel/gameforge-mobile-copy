const logger = require('../utils/logger');

async function marketingAgent({ grokClient, input, previousStage }) {
  const systemPrompt = 'You are Grok acting as a growth marketer for mobile games.';
  const userPrompt = `Based on the prototype plan: ${previousStage.prototypePlan}. Create a launch campaign outline, key channels, and 3 ad copy variants. Audience: ${input.audience || 'casual mobile gamers'}.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.6,
  });

  logger.info('Marketing plan completed.');

  return {
    campaignPlan: response.content,
    raw: response.raw,
  };
}

module.exports = marketingAgent;
