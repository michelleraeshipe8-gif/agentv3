export class Ledger {
  constructor() { this.entries = []; }
  log(entry) { this.entries.push({ time: Date.now(), ...entry }); }
}