export class Planner {
  plan(input) {
    return {
      goal: input,
      graph: [
        { id: "analyze", dependsOn: [] },
        { id: "research", dependsOn: ["analyze"] },
        { id: "execute", dependsOn: ["research"] },
        { id: "evaluate", dependsOn: ["execute"] }
      ]
    };
  }
}