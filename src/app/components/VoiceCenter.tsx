import React from 'react';
import { SessionStatus } from '@/app/types';

interface VoiceCenterProps {
  sessionStatus: SessionStatus;
  onToggleConnection: () => void;
  isPTTActive: boolean;
  setIsPTTActive: (val: boolean) => void;
  isPTTUserSpeaking: boolean;
  handleTalkButtonDown: () => void;
  handleTalkButtonUp: () => void;
  isSearching?: boolean;
  hasPortfolio?: boolean;
}

export default function VoiceCenter({
  sessionStatus,
  onToggleConnection,
  isPTTActive,
  setIsPTTActive,
  isPTTUserSpeaking,
  handleTalkButtonDown,
  handleTalkButtonUp,
  isSearching = false,
  hasPortfolio = true,
}: VoiceCenterProps) {
  const isConnected = sessionStatus === "CONNECTED";
  const isConnecting = sessionStatus === "CONNECTING";

  const getVoiceStatus = () => {
    if (!isConnected) return "Desconectado";
    if (isPTTUserSpeaking) return "Hablando...";
    if (isPTTActive) return "Presiona para hablar";
    return "Escuchando...";
  };

  const getMicButtonClasses = () => {
    const baseClasses = "w-32 h-32 rounded-full border-none font-bold text-4xl cursor-pointer transition-all duration-300 shadow-lg";

    if (!isConnected) {
      return `${baseClasses} bg-gray-400 text-white`;
    }

    if (isPTTUserSpeaking) {
      return `${baseClasses} bg-red-500 text-white scale-110 animate-pulse`;
    }

    return `${baseClasses} bg-gradient-to-br from-[#2c5472] to-[#4a8bc2] text-white hover:scale-105 hover:shadow-xl`;
  };

  const handleMicClick = () => {
    if (!isConnected) {
      onToggleConnection();
      return;
    }

    if (isPTTActive) {
      if (isPTTUserSpeaking) {
        handleTalkButtonUp();
      } else {
        handleTalkButtonDown();
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-8">
      {/* Voice Visualizer Card */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 text-center max-w-md w-full">
        {/* Main Microphone Button */}
        <button
          onClick={handleMicClick}
          className={getMicButtonClasses()}
          disabled={isConnecting}
        >
          {!isConnected ? '🔌' : isPTTUserSpeaking ? '🔴' : '🎤'}
        </button>

        {/* Voice Status */}
        <div className="mt-6 mb-4">
          <p className="text-lg font-semibold text-[#2c5472]">
            {getVoiceStatus()}
          </p>
          {isConnecting && (
            <p className="text-sm text-gray-500 mt-1">Conectando...</p>
          )}
        </div>

        {/* PTT Toggle */}
        {isConnected && (
          <div className="flex items-center justify-center gap-3 mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-[#2c5472]">
              <input
                type="checkbox"
                checked={isPTTActive}
                onChange={(e) => setIsPTTActive(e.target.checked)}
                className="w-4 h-4 text-[#2c5472] rounded focus:ring-[#4a8bc2]"
              />
              Presionar para hablar
            </label>
          </div>
        )}

        {/* Activity Indicators */}
        {isConnected && (
          <div className="flex flex-wrap gap-2 justify-center">
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-[#2c5472]">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Búsqueda web activa
            </div>
            {hasPortfolio && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-[#2c5472]">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                Portfolio disponible
              </div>
            )}
            {isSearching && (
              <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-xs font-medium text-orange-600">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-spin"></div>
                Buscando información...
              </div>
            )}
          </div>
        )}
      </div>

      {/* Connection Help */}
      {!isConnected && !isConnecting && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Haz clic en el botón para conectarte y comenzar a hablar
          </p>
        </div>
      )}
    </div>
  );
}