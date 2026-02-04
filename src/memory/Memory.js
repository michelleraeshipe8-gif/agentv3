export class Memory {
  constructor() {
    this.episodic = [];
    this.semantic = {};
    this.procedural = {};
  }
  remember(type, key, value) {
    if (type === "semantic") this.semantic[key] = value;
    if (type === "procedural") this.procedural[key] = value;
    if (type === "episodic") this.episodic.push(value);
  }
}