export type NodeID = 'planner' | 'executor' | 'tool';

export interface GraphNode {
  id: NodeID;
  run: (input: string, context: GraphContext) => Promise<string>;
}

export interface GraphContext {
  history: string[];
  tools: Record<string, (input: string) => Promise<string>>;
}
