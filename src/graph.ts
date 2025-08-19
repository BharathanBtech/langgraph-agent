import { planner } from './nodes/planner';
import { executor } from './nodes/executor';
import { tools } from './nodes/tools';
import { GraphContext } from './types/graph';

export async function runGraph(input: string) {
  const context: GraphContext = { history: [], tools };
  const plan = await planner.run(input, context);
  const result = await executor.run(plan, context);
  return { result, history: context.history };
}
