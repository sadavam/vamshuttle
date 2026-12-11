import { useState, useEffect, useRef } from 'react'
import './ChatWidget.scss'
import Icon from '../../common/Icon'
import { ICONS } from '../../../assets/icons/icons'
import useChat from '../../../hooks/useChat'

/**
 * ChatWidget — floating chat button and panel.
 *
 * @param {Function} onSend - optional `(text) => Promise<string>`.
 *   Connect the real AI agent here; the resolved string is shown as the agent's reply.
 */
function ChatWidget({ onSend }) {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const { messages, isLoading, sendMessage } = useChat({ onSend })
  const logEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    function handleKeyDown(e) {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    logEndRef.current?.scrollIntoView?.({ block: 'end' })
  }, [messages, isLoading, isOpen])

  function handleSubmit(e) {
    e.preventDefault()
    if (!draft.trim() || isLoading) return
    sendMessage(draft)
    setDraft('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <section className="chat-widget__panel" role="dialog" aria-label="Assistant chat">
          <header className="chat-widget__header">
            <div className="chat-widget__title">
              <Icon name={ICONS.SMART_TOY} size="md" color="primary" />
              <span>Assistant</span>
            </div>
            <button
              type="button"
              className="chat-widget__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <Icon name={ICONS.CLOSE} size="md" />
            </button>
          </header>

          <div className="chat-widget__log" role="log" aria-live="polite">
            {messages.length === 0 && (
              <p className="chat-widget__empty">Ask me to book a shuttle.</p>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`chat-message chat-message--${m.role}`}>
                <div className="chat-message__bubble">{m.text}</div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message chat-message--agent" aria-label="Assistant is typing">
                <div className="chat-message__bubble chat-message__typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={logEndRef} />
          </div>

          <form className="chat-widget__form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              className="chat-widget__input"
              rows={1}
              value={draft}
              placeholder="Type a message..."
              aria-label="Message"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              className="chat-widget__send"
              disabled={!draft.trim() || isLoading}
              aria-label="Send message"
            >
              <Icon name={ICONS.SEND} size="md" color="inverse" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-widget__toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <Icon name={isOpen ? ICONS.CLOSE : ICONS.CHAT} size="lg" color="inverse" />
      </button>
    </div>
  )
}

export default ChatWidget
