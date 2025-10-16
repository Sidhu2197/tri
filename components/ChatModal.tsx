
import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessageToServer } from '../services/chatService';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    type: 'ai' | 'user';
    text: string;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        { type: 'ai', text: "Hello! I'm MotherAI. I'm here to support your learning, motivation, and care. How are you feeling today?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatWindowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        const userMessage = inputValue.trim();
        if (userMessage === '' || isLoading) return;

        setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
        setInputValue('');
        setIsLoading(true);

        try {
            const aiResponse = await sendChatMessageToServer(userMessage);
            setMessages(prev => [...prev, { type: 'ai', text: aiResponse }]);
        } catch (error) {
            console.error("Failed to get response from server:", error);
            setMessages(prev => [...prev, { type: 'ai', text: "Sorry, I'm having a little trouble connecting right now. Please try again later." }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className={`chat-modal ${isOpen ? 'visible' : ''}`}>
            <div className="chat-header">
                <span><i className="fas fa-heart"></i> MotherAI: Your Emotional Guide</span>
                <button className="close-btn" onClick={onClose}><i className="fas fa-times"></i></button>
            </div>
            <div className="chat-window" ref={chatWindowRef}>
                {messages.map((msg, index) => (
                    <div key={index} className={`chat-message ${msg.type}`} dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></div>
                ))}
                 {isLoading && <div className="chat-message ai">Thinking...</div>}
            </div>
            <div className="chat-input-area">
                <input
                    type="text"
                    placeholder="Ask a doubt or share your mood..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isLoading}
                />
                <button onClick={handleSendMessage} disabled={isLoading}>
                    <i className="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    );
};

export default ChatModal;
