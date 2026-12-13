// File: packages/vue/src/composables/useAgentBridge.ts | Map: options -> initAgentBridge on mount -> shallowRef -> destroy before unmount
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'
import type { ShallowRef } from 'vue'
import { initAgentBridge } from '../../../ui/src/agent.js'
import type { AgentBridge, AgentBridgeOptions } from '../../../ui/src/agent.js'

/**
 * 0.19.0: starts the agent bridge (agent.js) on mount and stops it before unmount; null until mounted. Only elements with
 * data-agent / data-agent-id are exposed. webmcp: true registers the tools with WebMCP where the browser has it (experimental).
 */
export function useAgentBridge(options: AgentBridgeOptions = {}): ShallowRef<AgentBridge | null> {
  const bridge = shallowRef<AgentBridge | null>(null)
  onMounted(() => {
    bridge.value = initAgentBridge(options)
  })
  onBeforeUnmount(() => {
    bridge.value?.destroy()
    bridge.value = null
  })
  return bridge
}
