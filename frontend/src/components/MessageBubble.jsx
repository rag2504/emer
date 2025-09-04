import React from 'react';
import { Bot, User } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isBot = message.sender === 'bot';
  
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex items-start space-x-2 animate-in slide-in-from-bottom-1 duration-300 ${
      isBot ? 'justify-start' : 'justify-end flex-row-reverse space-x-reverse'
    }`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
        isBot 
          ? 'bg-gradient-to-r from-emerald-500 to-teal-600' 
          : 'bg-gradient-to-r from-blue-500 to-indigo-600'
      }`}>
        {isBot ? (
          <Bot className="w-3 h-3 text-white" />
        ) : (
          <User className="w-3 h-3 text-white" />
        )}
      </div>

      {/* Message Container */}
      <div className={`max-w-xs lg:max-w-md ${isBot ? 'mr-8' : 'ml-8'}`}>
        {/* Message Bubble */}
        <div className={`px-3 py-2 rounded-2xl shadow-sm ${
          isBot
            ? 'bg-white border border-gray-200 text-gray-800 rounded-bl-md'
            : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-br-md'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.text}
          </p>
        </div>

        {/* Timestamp */}
        <div className={`mt-1 ${isBot ? 'text-left' : 'text-right'}`}>
          <span className="text-xs text-gray-400">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;