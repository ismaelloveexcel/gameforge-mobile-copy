const marketResearchAgent = require('./marketResearchAgent');
const ideaFilterAgent = require('./ideaFilterAgent');
const supervisorAgent = require('./supervisorAgent');
const gameBuilderAgent = require('./gameBuilderAgent');
const qaAgent = require('./qaAgent');
const marketingAgent = require('./marketingAgent');

const agentRegistry = {
  marketResearch: marketResearchAgent,
  ideaFilter: ideaFilterAgent,
  supervisor: supervisorAgent,
  gameBuilder: gameBuilderAgent,
  qa: qaAgent,
  marketing: marketingAgent,
};

module.exports = agentRegistry;
