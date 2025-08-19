export const tools = {
  calculator: async (input: string) => {
    // naive eval (replace with math.js for safety)
    try {
      return `Result: ${eval(input)}`;
    } catch {
      return 'Invalid expression';
    }
  },
  search: async (input: string) => {
    return `Pretend search result for "${input}"`; // Replace with real API
  },
};
