const logger = require('../utils/logger');

async function gameBuilderAgent({ grokClient, input, previousStage }) {
  const systemPrompt = 'You are Grok acting as a game design lead creating a prototype plan.';
  const ideaSummary =
    previousStage?.ideas || previousStage?.supervisorDecision || 'No idea data provided.';
  const userPrompt = `Using the selected ideas: ${ideaSummary}.\nCreate a concise prototype plan including core loop, art style, and engine suggestion. Constraints: ${input.constraints || 'none'}.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.7,
  });

  logger.info('Game build plan completed.');

  return {
    prototypePlan: response.content,
    raw: response.raw,
  };
}

module.exports = gameBuilderAgent;
