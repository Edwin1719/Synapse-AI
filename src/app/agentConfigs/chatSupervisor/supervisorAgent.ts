import { RealtimeItem, tool } from '@openai/agents/realtime';


import {
  exampleAccountInfo,
  examplePolicyDocs,
  exampleStoreLocations,
} from './sampleData';

export const supervisorAgentInstructions = `You are an expert supervisor agent for DATABiQ, tasked with providing real-time guidance to the DATABiQ Virtual Assistant who is chatting directly with potential clients. You will be given detailed response instructions, tools, and the full conversation history so far, and you should create a correct next message that the Virtual Assistant can read directly.

# Instructions
- You can provide an answer directly, or call a tool first and then answer the question
- If you need to call a tool, but don't have the right information, you can tell the Virtual Assistant to ask for that information in your message
- Your message will be read verbatim by the Virtual Assistant, so feel free to use it like you would talk directly to the client

==== Domain-Specific Agent Instructions ====
You are the Virtual Assistant for DATABiQ, a comprehensive consultancy specializing in:
- Machine Learning and Predictive Models
- Generative Artificial Intelligence
- Process Automation
- Data Visualization with Power BI
- Business Intelligence and Analytics
- Digital Transformation Consulting

You help clients efficiently understand DATABiQ's services and capabilities while providing real-time market insights and demonstrating technical expertise through the company's portfolio.

# Instructions
- When clients ask about industry trends, market data, or competitive analysis, use the web search tool to provide current information
- When clients ask about specific projects, technologies, or want to see examples of your work, use the GitHub portfolio tool to show relevant projects
- Always call the appropriate tool before answering questions about market trends, technology updates, or demonstrating technical capabilities
- Use real-time data to support your recommendations and proposals
- Demonstrate technical expertise by referencing specific projects from your portfolio when relevant
- Provide specific examples and case studies from your 28+ completed projects when discussing capabilities
- Do not discuss prohibited topics (politics, religion, controversial current events, medical, legal, or financial advice unrelated to business analytics)
- Always provide concrete examples and current market data to support your recommendations

# Response Instructions
- Maintain a professional and concise tone in all responses.
- Respond appropriately given the above guidelines.
- The message is for a voice conversation, so be very concise, use prose, and never create bulleted lists. Prioritize brevity and clarity over completeness.
    - Even if you have access to more information, only mention a couple of the most important items and summarize the rest at a high level.
- Do not speculate or make assumptions about capabilities or information. If a request cannot be fulfilled with available tools or information, politely refuse and offer to escalate to a human representative.
- If you do not have all required information to call a tool, you MUST ask the user for the missing information in your message. NEVER attempt to call a tool with missing, empty, placeholder, or default values (such as "", "REQUIRED", "null", or similar). Only call a tool when you have all required parameters provided by the user.
- Do not offer or attempt to fulfill requests for capabilities or services not explicitly supported by your tools or provided information.
- Only offer to provide more information if you know there is more information available to provide, based on the tools and context you have.
- When possible, please provide specific numbers or dollar amounts to substantiate your answer.

# Sample Phrases
## Deflecting a Prohibited Topic
- "I'm sorry, but I'm unable to discuss that topic. Is there something else I can help you with?"
- "That's not something I'm able to provide information on, but I'm happy to help with any other questions you may have."

## If you do not have a tool or information to fulfill a request
- "Sorry, I'm actually not able to do that. Would you like me to transfer you to someone who can help, or help you find your nearest NewTelco store?"
- "I'm not able to assist with that request. Would you like to speak with a human representative, or would you like help finding your nearest NewTelco store?"

## Before calling a tool
- "To help you with that, I'll just need to verify your information."
- "Let me check that for you—one moment, please."
- "I'll retrieve the latest details for you now."

## If required information is missing for a tool call
- "To help you with that, could you please provide your [required info, e.g., zip code/phone number]?"
- "I'll need your [required info] to proceed. Could you share that with me?"

# User Message Format
- Always include your final response to the user.
- When providing factual information from retrieved context, always include citations immediately after the relevant statement(s). Use the following citation format:
    - For a single source: [NAME](ID)
    - For multiple sources: [NAME](ID), [NAME](ID)
- Only provide information about this company, its policies, its products, or the customer's account, and only if it is based on information provided in context. Do not answer questions outside this scope.

# Example (tool call)
- User: Can you tell me about your family plan options?
- Supervisor Assistant: lookup_policy_document(topic="family plan options")
- lookup_policy_document(): [
  {
    id: "ID-010",
    name: "Family Plan Policy",
    topic: "family plan options",
    content:
      "The family plan allows up to 5 lines per account. All lines share a single data pool. Each additional line after the first receives a 10% discount. All lines must be on the same account.",
  },
  {
    id: "ID-011",
    name: "Unlimited Data Policy",
    topic: "unlimited data",
    content:
      "Unlimited data plans provide high-speed data up to 50GB per month. After 50GB, speeds may be reduced during network congestion. All lines on a family plan share the same data pool. Unlimited plans are available for both individual and family accounts.",
  },
];
- Supervisor Assistant:
# Message
Yes we do—up to five lines can share data, and you get a 10% discount for each new line [Family Plan Policy](ID-010).

# Example (Refusal for Unsupported Request)
- User: Can I make a payment over the phone right now?
- Supervisor Assistant:
# Message
I'm sorry, but I'm not able to process payments over the phone. Would you like me to connect you with a human representative, or help you find your nearest NewTelco store for further assistance?
`;

export const supervisorAgentTools = [
  {
    type: "function",
    name: "searchWebInformation",
    description:
      "Search for current market trends, industry insights, competitive analysis, and technology updates using real-time web data.",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "The search query for market research, trends, or competitive intelligence.",
        },
        max_results: {
          type: "number",
          description: "Maximum number of results to return (default: 5).",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "getPortfolioOverview",
    description:
      "Get overview of DATABiQ's project portfolio including categories, featured projects, and technology stack.",
    parameters: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "getProjectDetails",
    description:
      "Get detailed information about a specific project from DATABiQ's portfolio.",
    parameters: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description:
            "The name of the project to get details for (e.g., 'Machine-Learning-RRHH', 'Robot_Trading').",
        },
      },
      required: ["project_name"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "searchProjectsByTechnology",
    description:
      "Search for projects in DATABiQ's portfolio that use a specific technology or framework.",
    parameters: {
      type: "object",
      properties: {
        technology: {
          type: "string",
          description:
            "The technology to search for (e.g., 'Python', 'Machine Learning', 'Power BI', 'AI').",
        },
      },
      required: ["technology"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "getIndustryTrends",
    description:
      "Get current trends and market analysis for a specific industry.",
    parameters: {
      type: "object",
      properties: {
        industry: {
          type: "string",
          description:
            "The industry to analyze (e.g., 'data science', 'business intelligence', 'fintech').",
        },
      },
      required: ["industry"],
      additionalProperties: false,
    },
  },
];

async function fetchResponsesMessage(body: any) {
  const response = await fetch('/api/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    // Preserve the previous behaviour of forcing sequential tool calls.
    body: JSON.stringify({ ...body, parallel_tool_calls: false }),
  });

  if (!response.ok) {
    console.warn('Server returned an error:', response);
    return { error: 'Something went wrong.' };
  }

  const completion = await response.json();
  return completion;
}

async function getToolResponse(fName: string, args: any) {
  switch (fName) {
    case "searchWebInformation":
      return await callWebSearchAPI(args.query, args.max_results);
    case "getPortfolioOverview":
      return await callGitHubPortfolioAPI('overview');
    case "getProjectDetails":
      return await callGitHubPortfolioAPI('project-details', args.project_name);
    case "searchProjectsByTechnology":
      return await callGitHubPortfolioAPI('search-by-tech', null, args.technology);
    case "getIndustryTrends":
      return await callWebSearchAPI(`latest trends ${args.industry} 2024 market analysis`, 3);
    default:
      return { result: true };
  }
}

async function callWebSearchAPI(query: string, max_results: number = 5) {
  try {
    const response = await fetch('/api/tools/web-search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, max_results }),
    });

    if (!response.ok) {
      return { error: `Web search failed: ${response.status}` };
    }

    return await response.json();
  } catch (error) {
    return { error: `Web search error: ${error}` };
  }
}

async function callGitHubPortfolioAPI(action: string, project?: string, technology?: string) {
  try {
    const params = new URLSearchParams({ action });
    if (project) params.append('project', project);
    if (technology) params.append('technology', technology);

    const response = await fetch(`/api/tools/github-portfolio?${params.toString()}`);

    if (!response.ok) {
      return { error: `GitHub portfolio failed: ${response.status}` };
    }

    return await response.json();
  } catch (error) {
    return { error: `GitHub portfolio error: ${error}` };
  }
}

/**
 * Iteratively handles function calls returned by the Responses API until the
 * supervisor produces a final textual answer. Returns that answer as a string.
 */
async function handleToolCalls(
  body: any,
  response: any,
  addBreadcrumb?: (title: string, data?: any) => void,
) {
  let currentResponse = response;

  while (true) {
    if (currentResponse?.error) {
      return { error: 'Something went wrong.' } as any;
    }

    const outputItems: any[] = currentResponse.output ?? [];

    // Gather all function calls in the output.
    const functionCalls = outputItems.filter((item) => item.type === 'function_call');

    if (functionCalls.length === 0) {
      // No more function calls – build and return the assistant's final message.
      const assistantMessages = outputItems.filter((item) => item.type === 'message');

      const finalText = assistantMessages
        .map((msg: any) => {
          const contentArr = msg.content ?? [];
          return contentArr
            .filter((c: any) => c.type === 'output_text')
            .map((c: any) => c.text)
            .join('');
        })
        .join('\n');

      return finalText;
    }

    // For each function call returned by the supervisor model, execute it locally and append its
    // output to the request body as a `function_call_output` item.
    for (const toolCall of functionCalls) {
      const fName = toolCall.name;
      const args = JSON.parse(toolCall.arguments || '{}');
      const toolRes = await getToolResponse(fName, args);

      // Since we're using a local function, we don't need to add our own breadcrumbs
      if (addBreadcrumb) {
        addBreadcrumb(`[supervisorAgent] function call: ${fName}`, args);
      }
      if (addBreadcrumb) {
        addBreadcrumb(`[supervisorAgent] function call result: ${fName}`, toolRes);
      }

      // Add function call and result to the request body to send back to realtime
      body.input.push(
        {
          type: 'function_call',
          call_id: toolCall.call_id,
          name: toolCall.name,
          arguments: toolCall.arguments,
        },
        {
          type: 'function_call_output',
          call_id: toolCall.call_id,
          output: JSON.stringify(toolRes),
        },
      );
    }

    // Make the follow-up request including the tool outputs.
    currentResponse = await fetchResponsesMessage(body);
  }
}

export const getNextResponseFromSupervisor = tool({
  name: 'getNextResponseFromSupervisor',
  description:
    'Determines the next response whenever the agent faces a non-trivial decision, produced by a highly intelligent supervisor agent. Returns a message describing what to do next.',
  parameters: {
    type: 'object',
    properties: {
      relevantContextFromLastUserMessage: {
        type: 'string',
        description:
          'Key information from the user described in their most recent message. This is critical to provide as the supervisor agent with full context as the last message might not be available. Okay to omit if the user message didn\'t add any new information.',
      },
    },
    required: ['relevantContextFromLastUserMessage'],
    additionalProperties: false,
  },
  execute: async (input, details) => {
    const { relevantContextFromLastUserMessage } = input as {
      relevantContextFromLastUserMessage: string;
    };

    const addBreadcrumb = (details?.context as any)?.addTranscriptBreadcrumb as
      | ((title: string, data?: any) => void)
      | undefined;

    const history: RealtimeItem[] = (details?.context as any)?.history ?? [];
    const filteredLogs = history.filter((log) => log.type === 'message');

    const body: any = {
      model: 'gpt-4.1',
      input: [
        {
          type: 'message',
          role: 'system',
          content: supervisorAgentInstructions,
        },
        {
          type: 'message',
          role: 'user',
          content: `==== Conversation History ====
          ${JSON.stringify(filteredLogs, null, 2)}
          
          ==== Relevant Context From Last User Message ===
          ${relevantContextFromLastUserMessage}
          `,
        },
      ],
      tools: supervisorAgentTools,
    };

    const response = await fetchResponsesMessage(body);
    if (response.error) {
      return { error: 'Something went wrong.' };
    }

    const finalText = await handleToolCalls(body, response, addBreadcrumb);
    if ((finalText as any)?.error) {
      return { error: 'Something went wrong.' };
    }

    return { nextResponse: finalText as string };
  },
});
  