import React, { useState } from 'react';
import { Bot, Send, Sparkles, Lightbulb } from 'lucide-react';
import type { SocraticMessage, Course } from '../types';
import { gemini } from '../geminiService';

interface SocraticTutorProps {
  courses: Course[];
  activeCourseId: string;
  onSelectCourse: (id: string) => void;
}

export const SocraticTutor: React.FC<SocraticTutorProps> = ({ 
  courses, 
  activeCourseId, 
  onSelectCourse 
}) => {
  const currentCourse = courses.find(c => c.id === activeCourseId) || courses[0];

  const [messages, setMessages] = useState<SocraticMessage[]>([
    {
      id: 'm1',
      sender: 'tutor',
      timestamp: 'Just now',
      content: currentCourse 
        ? `Hello! I am your AI Study Coach for ${currentCourse.code} (${currentCourse.name}). I won't just hand you the answer or write code for you. Instead, I'll ask you guiding questions to help you understand the concepts yourself before exam day. What topic do you want to practice?`
        : `Welcome to your AI Study Coach! Add a course to start practicing exam questions and difficult concepts.`,
      suggestedPrompt: currentCourse ? `Test me on key concepts for ${currentCourse.code}` : undefined
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || !currentCourse) return;

    const userMsg: SocraticMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      timestamp: 'Just now',
      content: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const historyContext = messages.map(m => `${m.sender}: ${m.content}`);
      const aiReply = await gemini.querySocraticTutor(currentCourse, query, historyContext);

      const botMsg: SocraticMessage = {
        id: 'bot-' + Date.now(),
        sender: 'tutor',
        timestamp: 'Just now',
        content: aiReply
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white border border-[#E5E5EA] rounded-3xl p-4 sm:p-7 shadow-xs space-y-5 sm:space-y-6">
      {/* Header in Simple English */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F2F2F7] pb-4 sm:pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F5F3FF] border border-[#EDE9FE] flex items-center justify-center text-[#7C3AED] shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#1D1D1F] tracking-tight">
                AI Study Coach
              </h2>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#AF52DE]/10 text-[#AF52DE]">
                Practice Mode
              </span>
            </div>
            <p className="text-xs text-[#86868B]">
              Ask questions about course concepts. The AI guides your intuition without giving away direct answers.
            </p>
          </div>
        </div>

        {/* Course Pills */}
        {courses.length > 0 && (
          <div className="flex items-center gap-1 bg-[#F5F5F7] p-1 rounded-2xl border border-[#E5E5EA] overflow-x-auto max-w-full scrollbar-none">
            {courses.map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCourse(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  currentCourse?.id === c.id 
                    ? 'bg-white text-[#1D1D1F] shadow-xs' 
                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="space-y-4 max-h-[380px] sm:max-h-[420px] overflow-y-auto p-1 sm:p-2 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 sm:gap-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'tutor' && (
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            )}

            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-3.5 sm:p-4 text-xs leading-relaxed space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-[#0071E3] text-white rounded-tr-xs'
                  : 'bg-[#FBFBFD] border border-[#E5E5EA] text-[#1D1D1F] rounded-tl-xs shadow-2xs'
              }`}
            >
              <p>{msg.content}</p>

              {msg.suggestedPrompt && (
                <button
                  type="button"
                  onClick={() => handleSend(msg.suggestedPrompt)}
                  className="mt-2 text-[11px] font-bold flex items-center gap-1.5 text-[#7C3AED] hover:underline cursor-pointer bg-white px-2.5 py-1 rounded-lg border border-[#EDE9FE] text-left"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span className="break-words">Try: "{msg.suggestedPrompt}"</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#86868B] p-2">
            <Sparkles className="w-4 h-4 animate-spin text-[#7C3AED]" />
            <span>Formulating study question with Gemini AI...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="flex items-center gap-2 pt-2 border-t border-[#F2F2F7]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={
            currentCourse 
              ? `Ask a concept question about ${currentCourse.code}...` 
              : `Add a course first to start asking questions...`
          }
          disabled={!currentCourse}
          className="flex-1 text-xs px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] focus:bg-white focus:border-[#0071E3] focus:outline-hidden transition-all disabled:opacity-50"
        />
        <button
          type="button"
          onClick={() => handleSend()}
          disabled={!input.trim() || !currentCourse}
          aria-label="Send message"
          className="p-2.5 sm:p-3 rounded-2xl bg-[#0071E3] hover:bg-[#0077ED] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
