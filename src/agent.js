import { StateGraph, START, END, Annotation } from "@langchain/langgraph";

// 1. Define the State (The memory)
const StateAnnotation = Annotation.Root({
  messages: Annotation({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  })
});

// 2. Create a dummy node (No AI API keys needed yet)
const dummySecurityBot = async (state) => {
  return { messages: ["Hello! I am your new LangGraph agent deployed on LangSmith."] };
};

// 3. Map the Graph and Compile
const workflow = new StateGraph(StateAnnotation)
  .addNode("bot", dummySecurityBot)
  .addEdge(START, "bot")
  .addEdge("bot", END);

// Export the compiled graph exactly as 'graph' so LangSmith can find it
export const graph = workflow.compile();