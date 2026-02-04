export class Evaluator {
  evaluate(result) {
    return { approved: result.confidence >= 0.6, result };
  }
}