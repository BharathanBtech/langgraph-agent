import { GraphNode } from '../types/graph';

export const executor: GraphNode = {
  id: 'executor',
  async run(input, context) {
    const [toolName, ...args] = input.split(':');
    const tool = context.tools[toolName.trim()];
    if (!tool) return `Unknown tool: ${toolName}`;
    const result = await tool(args.join(':').trim());
    context.history.push(`Executor ran ${toolName}: ${result}`);
    return result;
  },
};
