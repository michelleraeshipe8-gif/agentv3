export class Executor {
  async execute(plan, tools) {
    let confidence = 1.0;
    for (const node of plan.graph) {
      if (node.id === "research") {
        const tool = tools.find(t => t.capability === "search");
        const res = await tool.execute(plan.goal);
        confidence *= res.confidence;
      }
    }
    return { output: "Execution complete", confidence };
  }
}