import { type SolverOptions, type SolverState, solveGenerator } from './solver';

const ctx: Worker = self as unknown as Worker;

ctx.onmessage = (event: MessageEvent) => {
  const { board, options }: { board: number[]; options: SolverOptions } =
    event.data;
  const solver = solveGenerator(board, options);

  const run = () => {
    const { speed = 100 } = options || {};
    const { value, done } = solver.next();

    if (value) {
      ctx.postMessage(value);
    }

    if (!done) {
      const waitTime = (value as SolverState | undefined)?.isBacktracking
        ? Math.max(speed, 150)
        : speed;
      setTimeout(run, waitTime);
    }
  };

  run();
};

export {};
