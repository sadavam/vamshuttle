import { useState, useCallback, useRef } from 'react'

/**
 * useChat — local chat state.
 *
 * @param {Object}   options
 * @param {Function} options.onSend - optional `(text) => Promise<string>`.
 *   Connect the real AI agent here. The resolved string is shown as the agent's reply.
 *   When omitted, only the user's messages are shown.
 */
function useChat({ onSend } = {}) {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const nextId = useRef(0)

  const append = useCallback((role, text) => {
    nextId.current += 1
    setMessages((prev) => [...prev, { id: nextId.current, role, text }])
  }, [])

  const addAgentMessage = useCallback((text) => append('agent', text), [append])

  const sendMessage = useCallback(async (rawText) => {
    const text = rawText.trim()
    if (!text || isLoading) return

    append('user', text)
    if (!onSend) return

    setIsLoading(true)
    try {
      const reply = await onSend(text)
      if (reply) append('agent', reply)
    } catch {
      append('agent', 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [append, isLoading, onSend])

  return { messages, isLoading, sendMessage, addAgentMessage }
}

export default useChat
