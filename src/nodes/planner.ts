import { GraphNode } from '../types/graph';
import { chat } from '../utils/openai';

export const planner: GraphNode = {
  id: 'planner',
  async run(input, context) {
    const prompt = `Given the user input "${input}", decide the next tool or action. Available tools: ${Object.keys(context.tools).join(', ')}`;
    const decision = await chat(prompt);
    context.history.push(`Planner decided: ${decision}`);
    return decision;
  },
};
