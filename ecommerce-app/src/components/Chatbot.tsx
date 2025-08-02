"use client";

import React, { useState } from 'react';
import ChatBubble from './ChatBubble';
import ChatWindow from './ChatWindow';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: 'Hello! How can I help you today?', sender: 'bot' },
  ]);
  const [inputValue, setInputValue] = useState('');

  const predefinedAnswers: { [key: string]: string } = {
    'shipping': 'We offer free shipping on all orders over $50.',
    'returns': 'You can return any item within 30 days of purchase.',
    'payment': 'We accept all major credit cards and PayPal.',
    'default': 'Sorry, I did not understand that. Can you please rephrase?',
  };

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const userMessage: Message = { text: inputValue, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);

    const botResponse: Message = {
      text: getBotResponse(inputValue),
      sender: 'bot',
    };

    setTimeout(() => {
        setMessages((prev) => [...prev, botResponse]);
    }, 500)

    setInputValue('');
  };

  const getBotResponse = (input: string): string => {
    const lowercasedInput = input.toLowerCase();
    for (const keyword in predefinedAnswers) {
      if (lowercasedInput.includes(keyword)) {
        return predefinedAnswers[keyword];
      }
    }
    return predefinedAnswers['default'];
  };

  return (
    <div>
      <ChatBubble onClick={() => setIsOpen(true)} />
      {isOpen && (
        <ChatWindow
          messages={messages}
          inputValue={inputValue}
          onInputChange={(e) => setInputValue(e.target.value)}
          onSendMessage={handleSendMessage}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default Chatbot;
