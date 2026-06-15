import React, { useState, useRef, useEffect } from 'react';
import { 
  FaHome, FaComments, FaSearch, FaPaperPlane, 
  FaPaperclip, FaSmile, FaEllipsisV, FaCircle, FaUserGraduate, 
  FaFileAlt, FaCode, FaBell, FaHistory, FaClock, FaCheckCircle, FaStopCircle
} from 'react-icons/fa';
import '../styles/AdvisorDashboard.css';
import { io } from 'socket.io-client'; 

const socket = io('http://localhost:3000');

function AdvisorDashboard() {
  const [activeTab, setActiveTab] = useState('todos');
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(1);
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const ROOM_ID = "sala_soporte_1";

  const [incomingRequests, setIncomingRequests] = useState([
    { id: 101, name: "Luis Ramírez", matricula: "A230011", subject: "Duda sobre diagramas de flujo" },
    { id: 102, name: "Sofía Castro", matricula: "A230045", subject: "Revisión de base de datos" }
  ]);

  const [students, setStudents] = useState([
    { 
      id: 1, name: "Juan Carlos Pérez", matricula: "A210345", status: "online", 
      project: "Sistema de Inventario", progress: 75,
      lastMsg: "Esperando conexión...", unread: 0,
      conversationStatus: "active",
      messages: [] 
    }
  ]);

  const activeStudent = students.find(s => s.id === selectedStudentId);
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'todos' ? true : student.status === 'online';
    return matchesSearch && matchesTab;
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeStudent?.messages]);

  // --- NUEVA FUNCIONALIDAD: WEBSOCKETS ---
  useEffect(() => {
    // El asesor se une a la sala
    socket.emit('joinRoom', { roomId: ROOM_ID });

    // Escuchamos los mensajes nuevos entrantes
    socket.on('newMessage', (savedMessage) => {
      const newMessage = {
        id: savedMessage.id || Date.now(),
        text: savedMessage.content,
        // Traducimos el sender del backend ('asesor' o 'user') al frontend ('advisor' o 'student')
        sender: savedMessage.senderType === 'asesor' ? 'advisor' : 'student',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setStudents(prevStudents => prevStudents.map(student => {
        // En un sistema real compararíamos: if (student.roomId === savedMessage.roomId)
        // Por ahora, actualizamos al estudiante seleccionado
        if (student.id === selectedStudentId) {
          return { 
            ...student, 
            messages: [...student.messages, newMessage], 
            lastMsg: newMessage.text 
          };
        }
        return student;
      }));
    });

    return () => {
      socket.off('newMessage');
    };
  }, [selectedStudentId]); 

  // --- FUNCIONALIDAD 1: ENVIAR MENSAJE (MODIFICADA) ---
  const handleSendMessage = () => {
    if (!inputValue.trim() || !activeStudent || activeStudent.conversationStatus === 'ended') return;
    
    // Emitimos el mensaje al backend en lugar de mutar el estado directamente
    socket.emit('sendMessage', {
      roomId: ROOM_ID,
      content: inputValue,
      senderType: 'asesor' // Identificamos que lo envía el asesor
    });

    // Limpiamos el input. El socket.on('newMessage') se encargará de mostrarlo en pantalla.
    setInputValue("");
  };

  const handleAcceptRequest = (requestId) => {
    const request = incomingRequests.find(req => req.id === requestId);
    if (!request) return;

    const newStudent = {
      id: Date.now(),
      name: request.name,
      matricula: request.matricula,
      status: "online",
      project: request.subject,
      progress: 0,
      lastMsg: `Asesoría iniciada: ${request.subject}`,
      unread: 0,
      conversationStatus: "active",
      messages: [
        { 
          id: Date.now() + 1, 
          text: `--- Solicitud aceptada. Tema: ${request.subject} ---`, 
          sender: "system", 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        }
      ]
    };

    setStudents([newStudent, ...students]);
    setIncomingRequests(incomingRequests.filter(req => req.id !== requestId));
    setSelectedStudentId(newStudent.id);
  };

  const handleSessionControl = (status) => {
    if (!activeStudent) return;

    const updatedStudents = students.map(student => {
      if (student.id === activeStudent.id) {
        let systemText = "";
        if (status === "waiting") systemText = "--- El asesor ha puesto la conversación en espera ---";
        if (status === "ended") systemText = "--- Conversación finalizada por el asesor ---";
        if (status === "active" && student.conversationStatus !== "active") systemText = "--- Conversación reanudada ---";

        const updatedStudent = { ...student, conversationStatus: status };

        if (systemText) {
          const sysMsg = {
            id: Date.now(), text: systemText, sender: "system", 
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          updatedStudent.messages = [...student.messages, sysMsg];
          updatedStudent.lastMsg = systemText;
        }
        return updatedStudent;
      }
      return student;
    });
    setStudents(updatedStudents);
  };

  const handleAttachClick = () => fileInputRef.current?.click();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) console.log("Archivo seleccionado:", file.name);
  };

  return (
    // Todo el JSX (HTML) se mantiene idéntico, ya que la UI ya estaba lista.
    <div className="adv-premium-layout">
      
      {/* 1. SIDEBAR ULTRA-SLIM */}
      <aside className="adv-sidebar">
        <div className="adv-logo-box">
          <img src="/UnachLogo.png" alt="UNACH" className="adv-logo" />
        </div>
        <nav className="adv-nav">
          <button className="adv-nav-btn"><FaHome /></button>
          <button className="adv-nav-btn active"><FaComments /></button>
        </nav>
      </aside>

      <div className="adv-main-wrapper">
        
        {/* TOPBAR / PERFIL DEL ASESOR */}
        <header className="adv-topbar">
          <div className="adv-topbar-title">
            <h1>Centro de Asesoría</h1>
            <span className="live-status"><FaCircle /> Plataforma Activa</span>
          </div>
          <div className="adv-topbar-profile">
            <button className="adv-icon-btn"><FaBell /></button>
            <div className="adv-profile-data">
              <span className="adv-name">Victor Benjamin Barrera Mendieta</span>
              <span className="adv-role">Asesor Académico</span>
            </div>
            <div className="adv-avatar-main">VB</div>
          </div>
        </header>

        {/* CONTENEDOR DE 3 COLUMNAS */}
        <div className="adv-workspace">
          
          {/* COLUMNA 1: BANDEJA DE ENTRADA Y SOLICITUDES */}
          <section className="adv-inbox">
            
            {/* PANEL DE SOLICITUDES ENTRANTES */}
            <div className="incoming-requests-section">
              <div className="requests-header">
                <h3>Solicitudes Entrantes ({incomingRequests.length})</h3>
              </div>
              {incomingRequests.length === 0 ? (
                <p style={{fontSize: '12px', color: '#64748b', textAlign: 'center'}}>No hay solicitudes nuevas</p>
              ) : (
                <div className="requests-list">
                  {incomingRequests.map(req => (
                    <div key={req.id} className="request-card">
                      <div className="req-info">
                        <h4>{req.name}</h4>
                        <p>{req.subject}</p>
                      </div>
                      <button 
                        className="btn-accept-request" 
                        onClick={() => handleAcceptRequest(req.id)}
                      >
                        Atender
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <hr className="inbox-divider" />

            {/* BANDEJA DE CHATS ACTIVOS */}
            <div className="inbox-header">
              <h2>Conversaciones</h2>
              <div className="inbox-search">
                <FaSearch className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Buscar alumno..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="inbox-tabs">
                <button className={`tab ${activeTab === 'todos' ? 'active' : ''}`} onClick={() => setActiveTab('todos')}>Todas</button>
                <button className={`tab ${activeTab === 'online' ? 'active' : ''}`} onClick={() => setActiveTab('online')}>En línea</button>
              </div>
            </div>

            <div className="inbox-list">
              {filteredStudents.map(student => (
                <div 
                  key={student.id} 
                  className={`inbox-item ${selectedStudentId === student.id ? 'active' : ''}`}
                  onClick={() => setSelectedStudentId(student.id)}
                >
                  <div className="inbox-avatar-wrapper">
                    <div className="inbox-avatar">{student.name.charAt(0)}</div>
                    {student.status === 'online' && <div className="status-dot online"></div>}
                  </div>
                  <div className="inbox-details">
                    <div className="inbox-name-row">
                      <h4>{student.name}</h4>
                      <span className="time">{student.messages[student.messages.length - 1]?.time}</span>
                    </div>
                    <p className="last-msg" style={{color: student.conversationStatus === 'ended' ? '#ef4444' : student.conversationStatus === 'waiting' ? '#eab308' : '#94a3b8'}}>
                      {student.lastMsg}
                    </p>
                  </div>
                  {student.unread > 0 && <div className="unread-badge">{student.unread}</div>}
                </div>
              ))}
            </div>
          </section>

          {/* COLUMNA 2: ÁREA DE CHAT ACTIVO */}
          <section className="adv-chat-area">
            {activeStudent ? (
              <>
                <div className="chat-header-glass">
                  <div className="chat-header-info">
                    <h3>{activeStudent.name}</h3>
                    <span>
                      {activeStudent.conversationStatus === 'waiting' ? '⏸️ En espera' : 
                       activeStudent.conversationStatus === 'ended' ? '⏹️ Finalizado' : 
                       activeStudent.status === 'online' ? '🟢 En línea ahora' : '⚪ Desconectado'}
                    </span>
                  </div>
                  <button className="adv-icon-btn"><FaEllipsisV /></button>
                </div>

                <div className="chat-messages-container">
                  {activeStudent.messages.map(msg => (
                    msg.sender === "system" ? (
                      <div key={msg.id} style={{ textAlign: 'center', color: '#64748b', fontSize: '11px', margin: '10px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {msg.text}
                      </div>
                    ) : (
                      <div key={msg.id} className={`chat-bubble-wrapper ${msg.sender}`}>
                        <div className={`chat-bubble ${msg.sender}`}>
                          <p>{msg.text}</p>
                          <span className="msg-time">{msg.time}</span>
                        </div>
                      </div>
                    )
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-zone" style={{ opacity: activeStudent.conversationStatus === 'ended' ? 0.5 : 1 }}>
                  <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileChange} />
                  <button className="adv-icon-btn" onClick={handleAttachClick} disabled={activeStudent.conversationStatus === 'ended'}>
                    <FaPaperclip />
                  </button>
                  
                  <div className="input-pill">
                    <input 
                      type="text" 
                      placeholder={activeStudent.conversationStatus === 'ended' ? "Conversación finalizada..." : "Escribe tu asesoría..."}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      disabled={activeStudent.conversationStatus === 'ended'}
                    />
                    <button className="adv-icon-btn" disabled={activeStudent.conversationStatus === 'ended'}><FaSmile /></button>
                  </div>
                  <button className="btn-send-gold" onClick={handleSendMessage} disabled={activeStudent.conversationStatus === 'ended'}>
                    <FaPaperPlane />
                  </button>
                </div>
              </>
            ) : (
              <div className="chat-empty-state">
                <FaComments size={60} />
                <h3>Selecciona una conversación</h3>
              </div>
            )}
          </section>

          {/* COLUMNA 3: PANEL DE DETALLES DEL ALUMNO */}
          <aside className="adv-student-details">
            {activeStudent ? (
              <div className="details-content">
                <div className="details-profile-card">
                  <div className="big-avatar">{activeStudent.name.charAt(0)}</div>
                  <h3>{activeStudent.name}</h3>
                  <span className="badge-matricula">{activeStudent.matricula}</span>
                </div>

                {/* BOTONES DE CONTROL DE CONVERSACIÓN */}
                <div className="conversation-controls">
                  <h4>Gestión de Sesión</h4>
                  <div className="control-buttons-grid">
                    <button 
                      className="btn-control start" 
                      onClick={() => handleSessionControl('active')}
                      style={{ opacity: activeStudent.conversationStatus === 'active' ? 0.5 : 1 }}
                    >
                      <FaCheckCircle /> Iniciar
                    </button>
                    <button 
                      className="btn-control hold" 
                      onClick={() => handleSessionControl('waiting')}
                      style={{ opacity: activeStudent.conversationStatus === 'waiting' ? 0.5 : 1 }}
                    >
                      <FaClock /> En Espera
                    </button>
                    <button 
                      className="btn-control end" 
                      onClick={() => handleSessionControl('ended')}
                      style={{ opacity: activeStudent.conversationStatus === 'ended' ? 0.5 : 1 }}
                    >
                      <FaStopCircle /> Finalizar
                    </button>
                  </div>
                </div>

                <div className="details-section">
                  <h4>Información Académica</h4>
                  <div className="info-row">
                    <FaCode className="info-icon" />
                    <div>
                      <span className="info-label">Proyecto Actual</span>
                      <span className="info-value">{activeStudent.project}</span>
                    </div>
                  </div>
                  <div className="info-row">
                    <FaFileAlt className="info-icon" />
                    <div>
                      <span className="info-label">Progreso de Entrega</span>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${activeStudent.progress}%` }}></div>
                      </div>
                      <span className="progress-text">{activeStudent.progress}% completado</span>
                    </div>
                  </div>
                </div>

                {/* PANEL DE HISTORIAL DE CONVERSACIÓN */}
                <div className="details-section history-panel">
                  <h4><FaHistory className="inline-icon"/> Historial de Conversación</h4>
                  <p className="history-desc">Revisa el registro de asesorías anteriores con este alumno.</p>
                  <button className="btn-outline-gold full-width">Ver Historial Completo</button>
                </div>
                
              </div>
            ) : (
              <div className="details-empty">
                <FaUserGraduate size={40} />
                <p>Detalles del alumno aparecerán aquí</p>
              </div>
            )}
          </aside>

        </div>
      </div>
    </div>
  );
}

export default AdvisorDashboard;