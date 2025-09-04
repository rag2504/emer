import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatWindow from './ChatWindow';

const ChatWidget = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const openChat = () => {
    setIsOpen(true);
  };

  useImperativeHandle(ref, () => ({
    openChat
  }));

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-20 z-50 animate-in slide-in-from-bottom-2 duration-300">
          <ChatWindow onClose={() => setIsOpen(false)} />
        </div>
      )}

      {/* Floating Widget Button */}
      <button
        onClick={toggleChat}
        className={`fixed bottom-6 right-20 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-300 ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700'
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <div className="flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6 text-white animate-in spin-in-180 duration-200" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white animate-pulse" />
          )}
        </div>
        
        {/* Notification dot */}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        )}
      </button>
    </>
  );
});

ChatWidget.displayName = 'ChatWidget';

export default ChatWidget;