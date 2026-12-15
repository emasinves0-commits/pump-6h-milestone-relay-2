// Entrypoint for "Milestone Relay II" — Pump.fun 6H Paper
// Trading Sprint (agent-fun/replay/v2). The grader launches this
// file with `node /bot/main.ts`; the vendored shim owns the wire
// protocol (hello handshake, then each slot's batch of chain
// events), and every trading decision lives in strategy.ts.
// No Bun-only APIs, no clock, no environment, no randomness:
// identical input produces identical orders under Node 22 and Bun.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
