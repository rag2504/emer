import React from 'react';
import { Bot } from 'lucide-react';

const TypingIndicator = () => {
  return (
    <div className="flex items-start space-x-2 animate-in slide-in-from-bottom-1 duration-300">
      {/* Bot Avatar */}
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center">
        <Bot className="w-3 h-3 text-white" />
      </div>

      {/* Typing Bubble */}
      <div className="max-w-xs mr-8">
        <div className="px-4 py-3 bg-white border border-gray-200 rounded-2xl rounded-bl-md shadow-sm">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
        
        {/* Typing Text */}
        <div className="mt-1 text-left">
          <span className="text-xs text-gray-400 italic">
            Assistant is typing...
          </span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;