import { runGraph } from './graph';

(async () => {
  const input = 'What is 5 + 7?';
  const { result, history } = await runGraph(input);
  console.log('Final Output:', result);
  console.log('Execution History:', history);
})();
