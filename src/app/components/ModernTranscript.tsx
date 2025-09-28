"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { TranscriptItem } from "@/app/types";
import { useTranscript } from "@/app/contexts/TranscriptContext";
import { GuardrailChip } from "./GuardrailChip";

export interface ModernTranscriptProps {
  userText: string;
  setUserText: (val: string) => void;
  onSendMessage: () => void;
  canSend: boolean;
  downloadRecording: () => void;
}

function ModernTranscript({
  userText,
  setUserText,
  onSendMessage,
  canSend,
  downloadRecording,
}: ModernTranscriptProps) {
  const { transcriptItems } = useTranscript();
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const [prevLogs, setPrevLogs] = useState<TranscriptItem[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function scrollToBottom() {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }

  useEffect(() => {
    const hasNewMessage = transcriptItems.length > prevLogs.length;
    if (hasNewMessage) {
      scrollToBottom();
    }
    setPrevLogs(transcriptItems);
  }, [transcriptItems, prevLogs]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && canSend) {
      onSendMessage();
    }
  };

  const messageItems = transcriptItems
    .filter(item => item.type === "MESSAGE" && !item.isHidden)
    .sort((a, b) => a.createdAtMs - b.createdAtMs);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-[#2c5472]">Conversación</h3>
        <p className="text-sm text-gray-500">Asistente Virtual de DATABiQ</p>
      </div>

      {/* Messages Container */}
      <div
        ref={transcriptRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        {messageItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2c5472] to-[#4a8bc2] rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl text-white">💬</span>
            </div>
            <h4 className="text-lg font-medium text-[#2c5472] mb-2">
              ¡Hola! Soy tu Asistente Virtual
            </h4>
            <p className="text-gray-500 text-sm max-w-xs">
              Conecta el micrófono arriba y comienza a hablar conmigo sobre tus proyectos de datos
            </p>
          </div>
        ) : (
          messageItems.map((item) => {
            const { itemId, role, title = "", timestamp, guardrailResult } = item;
            const isUser = role === "user";
            const isBracketedMessage = title.startsWith("[") && title.endsWith("]");
            const displayTitle = isBracketedMessage ? title.slice(1, -1) : title;

            return (
              <div key={itemId} className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                  isUser
                    ? 'bg-gradient-to-br from-[#4a8bc2] to-[#5ba3d4] text-white'
                    : 'bg-gradient-to-br from-[#2c5472] to-[#3b6d94] text-white'
                }`}>
                  {isUser ? 'TÚ' : 'DB'}
                </div>

                {/* Message Bubble */}
                <div className={`flex flex-col max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
                  {/* Message Content */}
                  <div className={`relative px-4 py-3 rounded-2xl shadow-sm ${
                    isUser
                      ? 'bg-gradient-to-br from-[#4a8bc2] to-[#5ba3d4] text-white rounded-br-md'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-md'
                  }`}>
                    {/* Tool Call Indicator */}
                    {!isUser && title.includes('function call') && (
                      <div className="flex items-center gap-2 mb-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                        {title.includes('searchWebInformation') && 'Buscando en la web...'}
                        {title.includes('getPortfolioOverview') && 'Consultando portfolio...'}
                        {title.includes('getProjectDetails') && 'Obteniendo detalles del proyecto...'}
                        {!title.includes('searchWebInformation') && !title.includes('getPortfolioOverview') && !title.includes('getProjectDetails') && 'Procesando...'}
                      </div>
                    )}

                    <div className={`${isBracketedMessage ? 'italic opacity-75' : ''}`}>
                      <ReactMarkdown
                        className={`prose prose-sm max-w-none ${
                          isUser ? 'prose-invert' : ''
                        }`}
                        components={{
                          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                          ul: ({ children }) => <ul className="mb-2 last:mb-0 pl-4">{children}</ul>,
                          ol: ({ children }) => <ol className="mb-2 last:mb-0 pl-4">{children}</ol>,
                        }}
                      >
                        {displayTitle}
                      </ReactMarkdown>
                    </div>

                    {/* Message Tail */}
                    <div className={`absolute top-4 w-3 h-3 transform rotate-45 ${
                      isUser
                        ? '-right-1 bg-gradient-to-br from-[#4a8bc2] to-[#5ba3d4]'
                        : '-left-1 bg-white border-l border-b border-gray-200'
                    }`}></div>
                  </div>

                  {/* Guardrail Chip */}
                  {guardrailResult && (
                    <div className="mt-1 px-3 py-1 bg-gray-100 rounded-lg text-xs">
                      <GuardrailChip guardrailResult={guardrailResult} />
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className={`text-xs text-gray-400 mt-1 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                    {timestamp}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={canSend ? "Escribe un mensaje..." : "Conecta el micrófono para comenzar"}
            disabled={!canSend}
            className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4a8bc2] focus:border-transparent disabled:bg-gray-100 disabled:text-gray-400"
          />
          <button
            onClick={onSendMessage}
            disabled={!canSend || !userText.trim()}
            className="px-6 py-3 bg-gradient-to-r from-[#2c5472] to-[#4a8bc2] text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Enviar
          </button>
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="text-xs text-gray-500">
            {canSend ? "Presiona Enter para enviar" : "Usa el micrófono para una experiencia más fluida"}
          </p>
          {canSend && (
            <button
              onClick={downloadRecording}
              className="text-xs text-[#4a8bc2] hover:text-[#2c5472] transition-colors"
            >
              📥 Descargar audio
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ModernTranscript;