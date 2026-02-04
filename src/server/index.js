import { Planner } from "../planning/Planner.js";
import { Executor } from "../core/Executor.js";
import { Evaluator } from "../evaluation/Evaluator.js";
import { Memory } from "../memory/Memory.js";
import { Ledger } from "../ledger/Ledger.js";
import { SearchTool } from "../tools/SearchTool.js";

export async function runAgent(input) {
  const planner = new Planner();
  const executor = new Executor();
  const evaluator = new Evaluator();
  const memory = new Memory();
  const ledger = new Ledger();

  const plan = planner.plan(input);
  ledger.log({ stage: "plan", plan });

  const result = await executor.execute(plan, [SearchTool]);
  ledger.log({ stage: "execute", result });

  const evaluation = evaluator.evaluate(result);
  ledger.log({ stage: "evaluate", evaluation });

  return evaluation;
}