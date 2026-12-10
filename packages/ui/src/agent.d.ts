// File: packages/ui/src/agent.d.ts
// Types for the agent bridge (agent.js): snapshot/query/act on the elements a page opts in with data-agent / data-agent-id.

export type AgentAction = "click" | "fill" | "select" | "toggle";

export type AgentRole =
  | "button" | "link" | "textbox" | "searchbox" | "spinbutton" | "slider" | "combobox" | "file"
  | "checkbox" | "radio" | "switch" | "tab" | "option" | "menuitem" | "text" | (string & {});

/** One exposed element. A secret field (password, the field of a .oc-input-reveal, the value of a masked .oc-copy-field, data-agent-secret, cc-*, one-time-code, current-password, new-password) has secret: true and no value. */
export interface AgentElement {
  ref: string;
  role: AgentRole;
  name: string;
  /** At most 500 characters; a file field (role "file") never has a value. */
  value?: string;
  /** The value or text was longer than 500 characters and is cut. */
  truncated?: true;
  checked?: boolean;
  options?: Array<{ value: string; label: string; selected: boolean }>;
  disabled?: true;
  required?: true;
  /** readonly or aria-readonly="true": act() refuses fill. */
  readonly?: true;
  secret?: true;
  /** The element (or a parent) has data-agent-confirm: act() asks the user first. */
  confirm?: true;
}

export interface AgentSnapshot {
  url: string;
  title: string;
  elements: AgentElement[];
}

export interface AgentQuery {
  role?: string;
  /** Part of the name, any case. */
  name?: string;
  ref?: string;
}

export type AgentError = "not-found" | "unsupported-action" | "disabled" | "cross-origin" | "cancelled" | "declined" | "no-option"
  | "disabled-option" | "readonly" | "ambiguous-ref" | "invalid-value" | "failed";

export interface AgentResult {
  ok: boolean;
  ref: string;
  action: string;
  error?: AgentError;
}

/** Texts of the confirmation dialog. */
export interface AgentLabels {
  title: string;
  question: string;
  ok: string;
  cancel: string;
}

export interface AgentBridgeOptions {
  /** Where to look for data-agent elements (default document). */
  root?: Document | Element;
  /** Replaces the Omnia confirmation dialog for data-agent-confirm. */
  confirm?: (message: string, el: Element) => boolean | Promise<boolean>;
  labels?: Partial<AgentLabels>;
  /** initAgentBridge only, experimental: register the tools with WebMCP where the browser has it. */
  webmcp?: boolean;
  /** initAgentBridge only: also set window.ocAgent. */
  global?: boolean;
}

export interface AgentBridge {
  snapshot(opts?: { format?: "json" }): AgentSnapshot;
  snapshot(opts: { format: "text" }): string;
  query(filter?: AgentQuery | string): AgentElement[];
  act(ref: string, action: AgentAction, value?: unknown): Promise<AgentResult>;
  readonly stats: { reads: number; actions: number; refused: number };
  /** True while the WebMCP tools are registered. */
  webmcp: boolean;
  /** Unregisters the WebMCP tools and removes window.ocAgent (when this bridge set them). */
  destroy(): void;
}

export const AGENT_ACTIONS: readonly AgentAction[];
/** The bridge without WebMCP or a global. */
export function createAgentBridge(options?: AgentBridgeOptions): AgentBridge;
/** The bridge plus the optional window.ocAgent (global) and WebMCP tools (webmcp, experimental). */
export function initAgentBridge(options?: AgentBridgeOptions): AgentBridge;

declare global {
  interface Window {
    ocAgent?: AgentBridge;
  }
}
