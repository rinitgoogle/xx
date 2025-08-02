"use client";

import React from 'react';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

interface ChatWindowProps {
  messages: Message[];
  inputValue: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSendMessage: (e: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  inputValue,
  onInputChange,
  onSendMessage,
  onClose,
}) => {
  return (
    <div className="fixed bottom-24 right-4 w-80 h-96 bg-white rounded-lg shadow-lg flex flex-col">
      <div className="bg-blue-500 text-white p-4 rounded-t-lg flex justify-between items-center">
        <h2 className="text-lg font-semibold">Customer Service</h2>
        <button onClick={onClose} className="text-white hover:text-gray-200">
          &times;
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`mb-2 ${
              message.sender === 'user' ? 'text-right' : 'text-left'
            }`}
          >
            <span
              className={`inline-block p-2 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              {message.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={onSendMessage} className="p-4 border-t">
        <input
          type="text"
          value={inputValue}
          onChange={onInputChange}
          placeholder="Type your message..."
          className="w-full p-2 border rounded-lg"
        />
      </form>
    </div>
  );
};

export default ChatWindow;
