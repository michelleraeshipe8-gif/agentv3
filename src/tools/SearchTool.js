export const SearchTool = {
  capability: "search",
  execute: async (query) => {
    return { result: `Search results for ${query}`, confidence: 0.9 };
  }
};