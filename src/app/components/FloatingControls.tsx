"use client";

import React from 'react';
import { SessionStatus } from '@/app/types';

interface FloatingControlsProps {
  sessionStatus: SessionStatus;
  onStopConversation: () => void;
}

export default function FloatingControls({
  sessionStatus,
  onStopConversation,
}: FloatingControlsProps) {
  const isConnected = sessionStatus === "CONNECTED";

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Stop/Disconnect Button - Solo cuando está conectado */}
      {isConnected && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={onStopConversation}
            className="w-14 h-14 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-xl transition-all duration-200 hover:scale-105 flex items-center justify-center font-bold text-lg"
            title="Detener conversación"
          >
            ⏹️
          </button>
        </div>
      )}

      {/* Social Media Links - Siempre visibles */}
      <div className="fixed bottom-6 left-6 z-50">
        <div className="flex flex-col gap-3">
          {/* WhatsApp */}
          <button
            onClick={() => openLink('https://wa.me/573217199749')}
            className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center text-lg"
            title="WhatsApp: +57 321 719 9749"
          >
            💬
          </button>

          {/* LinkedIn */}
          <button
            onClick={() => openLink('https://www.linkedin.com/in/edwinquintero0329/')}
            className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center text-lg"
            title="LinkedIn: Edwin Quintero"
          >
            💼
          </button>

          {/* GitHub */}
          <button
            onClick={() => openLink('https://github.com/Edwin1719')}
            className="w-12 h-12 bg-gray-800 hover:bg-gray-900 text-white rounded-full shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center text-lg"
            title="GitHub: Portfolio completo"
          >
            🔗
          </button>

          {/* DATABiQ Badge */}
          <div className="mt-2 bg-gradient-to-r from-[#2c5472] to-[#4a8bc2] text-white text-xs font-medium rounded-full px-3 py-2 shadow-lg">
            <div className="text-center">
              <div className="font-bold">DATABiQ</div>
              <div className="opacity-90">Consulting</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}