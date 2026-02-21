import React, { useState } from 'react';
import axios from 'axios';

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<{ text: string; sender: 'user' | 'bot' }[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input;
        setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await axios.post("http://localhost:8000/api/chat", {
                message: userMessage
            });

            setMessages(prev => [...prev, { text: response.data.response, sender: 'bot' }]);
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, { text: 'Sorry, I am having trouble connecting to the server. Make sure the backend is running.', sender: 'bot' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="glass" style={{ height: '70vh', display: 'flex', flexDirection: 'column', maxWidth: '800px', margin: '2rem auto' }}>
            <h1 style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>AI Support Agent</h1>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.length === 0 && (
                    <div style={{ textAlign: 'center', opacity: 0.5, marginTop: '2rem' }}>
                        Ask me anything about the candidate's experience!
                    </div>
                )}
                {messages.map((m, i) => (
                    <div key={i} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                        <div style={{
                            padding: '0.8rem 1.2rem',
                            borderRadius: '16px',
                            background: m.sender === 'user' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                            border: m.sender === 'user' ? 'none' : '1px solid rgba(255,255,255,0.1)',
                            color: 'white',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                        }}>
                            {m.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div style={{ alignSelf: 'flex-start', maxWidth: '70%' }}>
                        <div style={{
                            padding: '0.8rem 1.2rem',
                            borderRadius: '16px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: 'white',
                            fontStyle: 'italic',
                            opacity: 0.7
                        }}>
                            Thinking...
                        </div>
                    </div>
                )}
            </div>
            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="glass-input"
                    disabled={isLoading}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        outline: 'none',
                        fontSize: '1rem',
                        opacity: isLoading ? 0.5 : 1
                    }}
                />
                <button
                    onClick={handleSend}
                    disabled={isLoading}
                    style={{
                        padding: '0 2rem',
                        borderRadius: '12px',
                        background: 'var(--accent-color)',
                        color: 'white',
                        border: 'none',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        fontWeight: '600',
                        transition: 'opacity 0.2s',
                        opacity: isLoading ? 0.5 : 1
                    }}
                >
                    {isLoading ? '...' : 'Send'}
                </button>
            </div>
        </div>
    );
};

export default Chat;
