import React, { useState, useRef, useEffect } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane, FaRobot } from 'react-icons/fa';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your specific health assistant. How can I help you today?", sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newUserMessage = {
            id: Date.now(),
            text: inputText,
            sender: 'user'
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputText("");

        // Simulate bot response
        setTimeout(() => {
            const botResponse = getBotResponse(inputText);
            const newBotMessage = {
                id: Date.now() + 1,
                text: botResponse,
                sender: 'bot'
            };
            setMessages(prev => [...prev, newBotMessage]);
        }, 1000);
    };

    const getBotResponse = (input) => {
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) return "Hi there! How are you feeling today?";
        if (lowerInput.includes('headache')) return "I'm sorry to hear that. Have you been drinking enough water? Try resting in a dark room.";
        if (lowerInput.includes('diet') || lowerInput.includes('food')) return "A balanced diet is key! Focus on whole foods, vegetables, and lean proteins.";
        if (lowerInput.includes('exercise') || lowerInput.includes('workout')) return "Consistency is better than intensity. Try to get at least 30 minutes of moderate activity daily.";
        if (lowerInput.includes('sleep')) return "Good sleep is vital for recovery. Try to maintain a consistent sleep schedule.";
        return "That's interesting. Tell me more, or ask me about diet, exercise, or symptoms.";
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 mb-4 overflow-hidden border border-gray-100 transition-all transform origin-bottom-right animate-slide-up">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-full">
                                <FaRobot />
                            </div>
                            <span className="font-semibold">Health Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
                            <FaTimes />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                    ? 'bg-blue-600 text-white self-end rounded-br-none'
                                    : 'bg-white text-gray-700 shadow-sm self-start rounded-bl-none border border-gray-100'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all"
                        />
                        <button
                            type="submit"
                            disabled={!inputText.trim()}
                            className="bg-blue-600 text-white p-2.5 rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
                        >
                            <FaPaperPlane className="text-sm" />
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-4 rounded-full shadow-lg transition-all transform hover:scale-110 ${isOpen ? 'bg-gray-400 rotate-90 text-white' : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    }`}
            >
                {isOpen ? <FaTimes className="text-xl" /> : <FaCommentDots className="text-2xl" />}
            </button>
        </div>
    );
};

export default ChatBot;
