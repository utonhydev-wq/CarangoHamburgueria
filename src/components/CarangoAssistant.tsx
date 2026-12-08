import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Send, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import {
  QUICK_QUESTIONS,
  getAssistantReply,
  type AssistantAction,
} from '../data/assistantEngine';
import { useStoreStatus } from '../hooks/useBrandStatus';
import { AssistantChatIcon, WhatsAppIcon } from './BrandIcons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Olá! Sou o assistente da Carango Hamburgueria. Escolha uma pergunta abaixo ou digite o que procura no cardápio, horário ou entrega.',
};

export const CarangoAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const storeStatus = useStoreStatus();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendQuery = (queryText: string) => {
    const cleaned = queryText.trim();
    if (!cleaned) return;

    const reply = getAssistantReply(cleaned);
    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    setMessages((prev) => [
      ...prev,
      { id: `user-${nowId}`, sender: 'user', text: cleaned },
      {
        id: `bot-${nowId}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleScrollAction = (targetId?: string) => {
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <div className="relative flex flex-col items-end">
      {/* Spring-animated Assistant Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistente Virtual da Carango Hamburgueria"
          className="animate-assistant-spring mb-3 flex w-[min(calc(100vw-2rem),372px)] max-h-[min(70dvh,520px)] flex-col overflow-hidden rounded-2xl border border-amber-brand/30 bg-charcoal shadow-2xl shadow-obsidian/80"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between gap-3 border-b border-cream/10 bg-obsidian/95 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-brand text-obsidian">
                <AssistantChatIcon className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="font-display truncate text-sm font-bold text-cream">
                  Assistente Carango
                </p>
                <p
                  className={`truncate text-[11px] font-semibold ${
                    storeStatus.isOpen ? 'text-[#22c55e]' : 'text-[#ef4444]'
                  }`}
                >
                  {storeStatus.label}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente virtual"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sand transition-colors hover:bg-charcoal-light hover:text-cream active:scale-[0.95]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-amber-brand font-medium text-obsidian'
                      : 'rounded-bl-sm border border-cream/10 bg-charcoal-light text-cream/95'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex max-w-[92%] flex-wrap gap-1.5">
                    {msg.actions.map((action) => {
                      if (action.type === 'whatsapp' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-obsidian transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }

                      if (action.type === 'scroll') {
                        return (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() =>
                              handleScrollAction(action.scrollTargetId)
                            }
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-amber-brand/35 bg-obsidian/70 px-3 py-1.5 text-xs font-semibold text-amber-brand transition-colors hover:bg-charcoal-light active:scale-[0.97]"
                          >
                            <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                            <span>{action.label}</span>
                          </button>
                        );
                      }

                      return (
                        <a
                          key={action.label}
                          href={action.href ?? BRAND.menuUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-cream/15 bg-obsidian/70 px-3 py-1.5 text-xs font-semibold text-cream transition-colors hover:border-cream/30 hover:bg-charcoal-light active:scale-[0.97]"
                        >
                          <span>{action.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* Interactive Quick Question Chips */}
            <div className="pt-1">
              <p className="mb-1.5 text-[11px] font-medium text-sand">
                Perguntas rápidas:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuery(q)}
                    className="rounded-xl border border-cream/12 bg-obsidian/70 px-2.5 py-1.5 text-left text-xs font-medium text-cream/90 transition-all duration-150 hover:border-amber-brand/50 hover:bg-charcoal-light hover:text-amber-brand active:scale-[0.97]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar (16px font-size prevents iOS Safari zoom) */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-cream/10 bg-obsidian/95 p-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre lanches, entrega..."
              aria-label="Digite sua dúvida sobre a Carango Hamburgueria"
              className="h-11 min-w-0 flex-1 rounded-xl border border-cream/15 bg-charcoal px-3.5 text-[16px] text-cream placeholder:text-sand/70 focus:border-amber-brand focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar pergunta"
              disabled={!input.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-brand text-obsidian transition-transform duration-150 hover:bg-amber-brand/90 active:scale-[0.95] disabled:opacity-45"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>
      )}

      {/* Compact circular icon-only Assistant button aligned above WhatsApp */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? 'Fechar assistente da Carango'
            : 'Abrir assistente virtual: Dúvidas sobre Cardápio e Loja'
        }
        title={isOpen ? 'Fechar ajuda' : 'Dúvidas? Cardápio & Loja'}
        className="hero-enter mr-1 flex h-11 w-11 items-center justify-center rounded-full border border-amber-brand/55 bg-charcoal/95 text-amber-brand shadow-lg shadow-obsidian/65 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-amber-brand hover:text-obsidian active:scale-[0.97]"
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <AssistantChatIcon className="h-5 w-5" />
        )}
      </button>
    </div>
  );
};
