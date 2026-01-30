const agentRegistry = require('./agents/agentRegistry');
const logger = require('./utils/logger');
const runStore = require('./storage/runStore');

const DEFAULT_PIPELINE = [
  'marketResearch',
  'ideaFilter',
  'supervisor',
  'gameBuilder',
  'qa',
  'marketing',
];

async function runPipeline({
  grokClient,
  input,
  pipeline = DEFAULT_PIPELINE,
  resumeRun = null,
  pauseAfter,
}) {
  const run =
    resumeRun ||
    runStore.createRun({
      pipelineId: 'core',
      input,
      status: 'running',
      pipeline,
    });

  const effectivePauseAfter =
    pauseAfter || (input?.requireApproval ? 'supervisor' : null);

  let previousStage =
    run.stages.length > 0 ? run.stages[run.stages.length - 1].output : null;

  try {
    for (let index = run.currentIndex; index < pipeline.length; index += 1) {
      const step = pipeline[index];
      const agent = agentRegistry[step];
      if (!agent) {
        throw new Error(`Unknown agent step: ${step}`);
      }

      logger.info(`Running agent: ${step}`);
      const stageOutput = await agent({ grokClient, input, previousStage });

      runStore.appendStage(run.id, {
        id: step,
        output: stageOutput,
        completedAt: new Date().toISOString(),
      });

      previousStage = stageOutput;

      if (effectivePauseAfter === step) {
        const pausedRun = runStore.updateRun(run.id, {
          status: 'awaiting_approval',
          result: previousStage,
        });
        return pausedRun;
      }
    }

    const updated = runStore.updateRun(run.id, {
      status: 'completed',
      result: previousStage,
    });

    return updated;
  } catch (error) {
    logger.error('Pipeline failed', { error: error.message });
    runStore.updateRun(run.id, {
      status: 'failed',
      error: error.message,
    });

    throw error;
  }
}

module.exports = {
  runPipeline,
  DEFAULT_PIPELINE,
};
