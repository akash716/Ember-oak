import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, ArrowRight, CornerDownLeft, Flame } from 'lucide-react';
import { CONCIERGE_FAQS, RESTAURANT_CONFIG } from '../data/restaurantData';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionTarget?: string;
}

export const AskEmberChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Welcome to Ember & Oak. I am your dining room concierge. What can I help you discover this evening?',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSend = (text: string) => {
    const query = text.trim();
    if (!query) return;

    // Add user message
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Process answer from structured knowledge base
    setTimeout(() => {
      const lower = query.toLowerCase();
      const matchedFaq = CONCIERGE_FAQS.find((faq) =>
        faq.triggers.some((trig) => lower.includes(trig))
      );

      let botReply: Message;
      if (matchedFaq) {
        botReply = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: matchedFaq.answer,
          actionLabel: matchedFaq.actionLabel,
          actionTarget: matchedFaq.actionTarget,
        };
      } else {
        botReply = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: `I'm a local dining concierge for Ember & Oak. For custom group inquiries, private dining, or questions about specific preparations, please call our hosts directly at ${RESTAURANT_CONFIG.phone} or email ${RESTAURANT_CONFIG.email}.`,
          actionLabel: 'Call Dining Room',
          actionTarget: `tel:${RESTAURANT_CONFIG.phone}`,
        };
      }

      setMessages((prev) => [...prev, botReply]);
    }, 350);
  };

  const quickReplies = [
    'Explore the menu',
    'Allergies and dietary needs',
    'Hours and location',
    'Make a reservation',
    'Contact the restaurant',
  ];

  return (
    <>
      {/* Floating Concierge Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#201e1b] hover:bg-[#292622] text-[#f2ece2] border border-[#f28c5c]/60 shadow-xl shadow-black/60 transition-all duration-200 hover:scale-105 active:scale-95 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
            aria-label="Open Ask Ember concierge chat"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#f28c5c] animate-pulse" />
            <MessageSquare className="w-4 h-4 text-[#f28c5c]" />
            <span className="text-xs font-medium tracking-wide">Ask Ember</span>
          </button>
        )}
      </div>

      {/* Concierge Dialog Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="concierge-heading"
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[82vh] bg-[#201e1b] border border-[#45403a] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Header */}
          <div className="p-4 bg-[#171614] border-b border-[#45403a]/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f28c5c]/20 border border-[#f28c5c]/40 flex items-center justify-center text-[#f28c5c]">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h3 id="concierge-heading" className="text-sm font-editorial font-medium text-[#f2ece2]">
                  Ask Ember
                </h3>
                <span className="text-[10px] text-[#b9b0a5] block">Restaurant Concierge Guide</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-md text-[#b9b0a5] hover:text-[#f2ece2] hover:bg-[#292622] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#f28c5c] cursor-pointer"
              aria-label="Close concierge chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3.5 max-h-[50vh] text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#f28c5c] text-[#21140e] font-medium rounded-br-none'
                      : 'bg-[#292622] text-[#f2ece2] border border-[#45403a]/50 rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Optional Action Button */}
                  {msg.actionLabel && msg.actionTarget && (
                    <div className="mt-2.5 pt-2 border-t border-white/10">
                      <a
                        href={msg.actionTarget}
                        onClick={() => {
                          if (msg.actionTarget?.startsWith('#')) {
                            setIsOpen(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#f28c5c] hover:underline"
                      >
                        <span>{msg.actionLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies Drawer */}
          <div className="px-4 py-2 bg-[#171614]/60 border-t border-[#45403a]/40 overflow-x-auto whitespace-nowrap flex gap-1.5">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                onClick={() => handleSend(reply)}
                className="px-2.5 py-1 text-[11px] rounded-full bg-[#292622] hover:bg-[#322e29] text-[#b9b0a5] hover:text-[#f2ece2] border border-[#45403a]/60 transition-colors shrink-0 cursor-pointer"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            className="p-3 bg-[#171614] border-t border-[#45403a]/60 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask about food, hours, bookings..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-[#201e1b] border border-[#45403a] text-xs text-[#f2ece2] placeholder-[#b9b0a5]/50 focus:outline-none focus:ring-1 focus:ring-[#f28c5c]"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 rounded-lg bg-[#f28c5c] hover:bg-[#ffad82] text-[#21140e] disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Send inquiry"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
