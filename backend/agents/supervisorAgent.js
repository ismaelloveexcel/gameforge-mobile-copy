const logger = require('../utils/logger');

async function supervisorAgent({ grokClient, input, previousStage }) {
  const systemPrompt = 'You are Grok acting as the supervising executive for an autonomous game studio.';
  const userPrompt = `Review the filtered ideas: ${previousStage.ideas}.\nProvide a clear decision on the top idea to pursue, the rationale, and any risks. Return a concise approval summary.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.4,
  });

  logger.info('Supervisor review completed.');

  return {
    supervisorDecision: response.content,
    raw: response.raw,
  };
}

module.exports = supervisorAgent;
