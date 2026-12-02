import Anthropic from '@anthropic-ai/sdk';
import { runLocalFallbackAgent } from './localFallback.js';
import { buildSystemPrompt } from './systemPrompt.js';
import { executeTool, toolDefinitions } from './tools.js';

const MAX_STEPS = 5;
const DEFAULT_MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-20250514';

let cachedSystemPrompt = null;
function getSystemPrompt() {
  if (!cachedSystemPrompt) {
    cachedSystemPrompt = buildSystemPrompt();
  }
  return cachedSystemPrompt;
}

export function hasConfiguredApiKey() {
  const key = (process.env.ANTHROPIC_API_KEY || '').trim();
  return Boolean(key && key !== 'your_anthropic_api_key_here');
}

/**
 * Run the Coach Bot agent loop: Receive -> Think -> Act -> Observe (max 5 iterations).
 * Falls back cleanly to deterministic tool-backed local mode when no ANTHROPIC_API_KEY is configured.
 *
 * @param {Array<{role: 'user' | 'assistant', content: string}>} messages
 * @param {{ client?: Anthropic, model?: string }} [options]
 * @returns {Promise<{ reply: string, toolsUsed: string[], steps: number, mode?: string }>}
 */
export async function runAgent(messages, options = {}) {
  const hasKey = hasConfiguredApiKey();
  const client = options.client ?? (hasKey ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY.trim() }) : null);

  if (!client) {
    return {
      ...runLocalFallbackAgent(messages),
      mode: 'local-fallback',
    };
  }

  const model = options.model || DEFAULT_MODEL;
  const system = getSystemPrompt();
  const workingMessages = messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const toolsUsed = [];

  for (let step = 1; step <= MAX_STEPS; step += 1) {
    // 1. THINK: Ask Claude for the next response or tool calls.
    const response = await client.messages.create({
      model,
      max_tokens: 900,
      system,
      tools: toolDefinitions,
      messages: workingMessages,
    });

    const contentBlocks = Array.isArray(response.content) ? response.content : [];
    const toolUseBlocks = contentBlocks.filter((block) => block.type === 'tool_use');

    // 2. DONE: If no tool calls remain, extract and return the text response.
    if (toolUseBlocks.length === 0) {
      const reply = contentBlocks
        .filter((block) => block.type === 'text')
        .map((block) => block.text)
        .join('\n')
        .trim();

      return {
        reply: reply || "I'm sorry, I couldn't form a response right now. Please try rephrasing.",
        toolsUsed,
        steps: step,
        mode: 'claude-api',
      };
    }

    // 3. ACT: Record the assistant's tool_use turn, then execute each tool.
    workingMessages.push({
      role: 'assistant',
      content: contentBlocks,
    });

    const toolResults = [];
    for (const toolCall of toolUseBlocks) {
      toolsUsed.push(toolCall.name);
      const output = executeTool(toolCall.name, toolCall.input);

      // 4. OBSERVE: Feed JSON tool result back into the conversation.
      toolResults.push({
        type: 'tool_result',
        tool_use_id: toolCall.id,
        content: JSON.stringify(output),
      });
    }

    workingMessages.push({
      role: 'user',
      content: toolResults,
    });
  }

  return {
    reply:
      'I reached my step limit while looking that up. Could you ask one specific exercise or plan question?',
    toolsUsed,
    steps: MAX_STEPS,
    mode: 'claude-api',
  };
}
