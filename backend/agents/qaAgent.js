const logger = require('../utils/logger');

async function qaAgent({ grokClient, input, previousStage }) {
  const systemPrompt = 'You are Grok acting as a QA lead designing test plans for game prototypes.';
  const userPrompt = `Create a QA checklist and success criteria for: ${previousStage.prototypePlan}. Target devices: ${input.devices || 'iOS/Android'}.`;

  const response = await grokClient.generate({
    systemPrompt,
    userPrompt,
    temperature: 0.4,
  });

  logger.info('QA plan completed.');

  return {
    qaPlan: response.content,
    raw: response.raw,
  };
}

module.exports = qaAgent;
