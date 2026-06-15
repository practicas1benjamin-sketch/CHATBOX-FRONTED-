import React, { useState, useRef, useEffect } from 'react';
import '../styles/Chat.css';
import { FaPaperPlane, FaPaperclip, FaEllipsisV, FaMoon } from 'react-icons/fa';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function Chat() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);
  
  const ROOM_ID = 'Sala_1';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); 
  };

  useEffect(() => {
    scrollToBottom();
    }, [messages]);

  useEffect(() => {
    socket.emit('joinRoom', ROOM_ID);
    
    socket.on('receiveMessage', (message) => {
      const formatMessage = {
        id: savedMessage.id || Date.now(),
        text: savedMessage.content,
        sender: savedMessage.senderType, // 'user' o 'bot'/'asesor'
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
        setMessages((prevMessages) => [...prevMessages, formatMessage]);
    });
    
    return () => {
      socket.off('receiveMessage');
    };
    }, []);

    const handleSendMessage = () => {
      if (inputValue.trim() === "") return;
      socket.emit('sendMessage', { room: ROOM_ID, content: inputValue, senderType: 'user' });
      setInputValue("");
    };
    
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };
    
  return (
    <div className="chat-wrapper-premium">
      <div className="chat-container-premium">
        
        {/* Cabecera Flotante */}
        <header className="chat-header-premium">
          <div className="user-info-premium">
            <div className="avatar-premium">
              <img src="/image_6f30bb.png" alt="Jaguar UNACH" />
              <span className="status-indicator"></span>
            </div>
            <div className="user-details">
              <h3>Asistente UNACH</h3>
              <p>En línea</p>
            </div>
          </div>
          <div className="header-actions">
          </div>
        </header>

        {/* Área de Mensajes */}
        <div className="chat-messages-premium">
          {messages.map((msg) => (
            <React.Fragment key={msg.id}>
              {msg.time && <div className="chat-timestamp-premium">{msg.time}</div>}
              
              <div className={`message-row-premium ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="bot-avatar-container">
                    <img src="/image_6f30bb.png" alt="Bot Jaguar" className="bot-avatar-img-premium" />
                  </div>
                )}
                
                <div className={`message-bubble-premium ${msg.sender}`}>
                  {msg.text}
                </div>
              </div>
            </React.Fragment>
          ))}
          {/* Este div invisible sirve como ancla para el scroll automático */}
          <div ref={messagesEndRef} />
        </div>

        {/* Barra de Entrada de Texto */}
        <div className="chat-input-area-premium">
          <button className="attach-btn">
          </button>
          <div className="input-wrapper">
            <input 
              type="text" 
              placeholder="Escribe un mensaje..." 
              value={inputValue} /* Enlazamos el input con el estado */
              onChange={(e) => setInputValue(e.target.value)} /* Actualizamos el estado al escribir */
              onKeyDown={handleKeyPress} /* Detectamos el Enter */
            />
          </div>
          <button className="send-btn-premium" onClick={handleSendMessage}>
            <FaPaperPlane className="send-icon" />
          </button>
        </div>
        
      </div>
    </div>
  );
}

export default Chat;