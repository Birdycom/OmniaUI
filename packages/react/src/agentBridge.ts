// File: packages/react/src/agentBridge.ts | Map: options -> initAgentBridge after mount -> state -> destroy on unmount
import { useEffect, useState } from "react";
import { initAgentBridge } from "../../ui/src/agent.js";
import type { AgentBridge, AgentBridgeOptions } from "../../ui/src/agent.js";

export type { AgentAction, AgentBridge, AgentBridgeOptions, AgentElement, AgentResult, AgentSnapshot } from "../../ui/src/agent.js";

/**
 * 0.19.0: starts the agent bridge (agent.js) after mount and stops it on unmount; null until mounted. Only elements with
 * data-agent / data-agent-id are exposed. webmcp: true registers the tools with WebMCP where the browser has it (experimental).
 * The options are read once per change of webmcp / global.
 */
export function useAgentBridge(options: AgentBridgeOptions = {}): AgentBridge | null {
  const [bridge, setBridge] = useState<AgentBridge | null>(null);
  const { webmcp = false, global = false } = options;
  useEffect(() => {
    const b = initAgentBridge({ ...options, webmcp, global });
    setBridge(b);
    return () => {
      b.destroy();
      setBridge(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webmcp, global]);
  return bridge;
}
