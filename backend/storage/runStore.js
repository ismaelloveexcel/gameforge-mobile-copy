const crypto = require('crypto');

const runs = new Map();

function createRun({ pipelineId, input, status = 'queued', pipeline = [] }) {
  const id = crypto.randomUUID();
  const run = {
    id,
    pipelineId,
    pipeline,
    currentIndex: 0,
    status,
    input,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    stages: [],
    result: null,
    error: null,
    approvals: null,
  };
  runs.set(id, run);
  return run;
}

function updateRun(id, updates) {
  const run = runs.get(id);
  if (!run) return null;
  const next = {
    ...run,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  runs.set(id, next);
  return next;
}

function appendStage(id, stage) {
  const run = runs.get(id);
  if (!run) return null;
  const stages = [...run.stages, stage];
  return updateRun(id, { stages, currentIndex: stages.length });
}

function getRun(id) {
  return runs.get(id);
}

function listRuns() {
  return Array.from(runs.values());
}

module.exports = {
  createRun,
  updateRun,
  appendStage,
  getRun,
  listRuns,
};
