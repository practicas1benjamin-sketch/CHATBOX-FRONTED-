import React, { useState } from 'react';
import { 
  FaHome, FaUsers, FaChartBar, FaCog, FaSignOutAlt, 
  FaCircle, FaBell, FaChalkboardTeacher, FaUserGraduate, 
  FaCheck, FaTimes, FaEllipsisV
} from 'react-icons/fa';
import '../styles/AdminDashboard.css';

// Importamos las nuevas vistas que vas a crear
import AdminUsers from './AdminUsers';
import AdminAnalytics from './AdminAnalytics';
import AdminSettings from './AdminSettings';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- MOCK DATA PARA EL DASHBOARD PRINCIPAL ---
  const stats = [
    { id: 1, title: "Alumnos Registrados", value: "342", icon: <FaUserGraduate />, color: "#3b82f6" },
    { id: 2, title: "Asesores Activos", value: "12", icon: <FaChalkboardTeacher />, color: "#10b981" },
    { id: 3, title: "Sesiones Hoy", value: "48", icon: <FaChartBar />, color: "#eab308" },
  ];

  const liveSessions = [
    { id: 1, advisor: "Ing. Laura Méndez", student: "Juan Carlos Pérez", subject: "Bases de Datos", status: "Activa", time: "15 min" },
    { id: 2, advisor: "Mtro. Carlos Ruiz", student: "María Fernanda Díaz", subject: "Ingeniería de Software", status: "En Espera", time: "05 min" },
    { id: 3, advisor: "Ing. Roberto Sánchez", student: "Luis Ramírez", subject: "Estructura de Datos", status: "Activa", time: "42 min" },
  ];

  const pendingApprovals = [
    { id: 101, name: "Fernando Valle", type: "Asesor", matricula: "Docente", date: "Hace 2 hrs" },
    { id: 102, name: "Ana Lucía Torres", type: "Alumno", matricula: "A230991", date: "Hace 5 hrs" },
  ];

  // --- FUNCIÓN PARA CAMBIAR DE VISTA ---
  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return <AdminUsers />;
      case 'analytics':
        return <AdminAnalytics />;
      case 'settings':
        return <AdminSettings />;
      case 'dashboard':
      default:
        return (
          <>
            {/* COLUMNA IZQUIERDA: DASHBOARD Y TABLAS */}
            <section className="admin-content-area">
              <div className="stats-grid">
                {stats.map(stat => (
                  <div key={stat.id} className="stat-card">
                    <div className="stat-icon" style={{ color: stat.color, background: `${stat.color}20` }}>{stat.icon}</div>
                    <div className="stat-info">
                      <h3>{stat.value}</h3>
                      <p>{stat.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="admin-panel-section">
                <div className="section-header">
                  <h2>Monitoreo de Sesiones en Vivo</h2>
                  <button className="btn-outline-gold-sm">Ver Todo</button>
                </div>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Asesor</th>
                        <th>Alumno</th>
                        <th>Materia / Proyecto</th>
                        <th>Duración</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveSessions.map(session => (
                        <tr key={session.id}>
                          <td>
                            <div className="user-cell">
                              <div className="mini-avatar">{session.advisor.charAt(0)}</div>
                              <span>{session.advisor}</span>
                            </div>
                          </td>
                          <td>{session.student}</td>
                          <td>{session.subject}</td>
                          <td>{session.time}</td>
                          <td>
                            <span className={`status-badge ${session.status === 'Activa' ? 'status-active' : 'status-waiting'}`}>
                              {session.status}
                            </span>
                          </td>
                          <td><button className="admin-icon-btn action-btn"><FaEllipsisV /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* COLUMNA DERECHA: NOTIFICACIONES */}
            <aside className="admin-side-panel">
              <div className="side-panel-header">
                <h3>Aprobaciones Pendientes</h3>
                <span className="badge-count">{pendingApprovals.length}</span>
              </div>
              <p className="side-panel-desc">Revisa y verifica los perfiles antes de darles acceso.</p>
              
              <div className="approvals-list">
                {pendingApprovals.map(req => (
                  <div key={req.id} className="approval-card">
                    <div className="approval-info">
                      <div className="approval-header-row">
                        <h4>{req.name}</h4>
                        <span className={`type-badge ${req.type === 'Asesor' ? 'type-advisor' : 'type-student'}`}>{req.type}</span>
                      </div>
                      <p>Matrícula: {req.matricula}</p>
                    </div>
                    <div className="approval-actions">
                      <button className="btn-approve" title="Aprobar"><FaCheck /></button>
                      <button className="btn-reject" title="Rechazar"><FaTimes /></button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="system-health-card">
                <h4>Estado del Servidor</h4>
                <div className="health-row"><span>Carga de CPU</span><span className="health-value ok">24%</span></div>
                <div className="health-row"><span>Memoria RAM</span><span className="health-value ok">4.2 GB / 16 GB</span></div>
                <div className="health-row"><span>Base de Datos</span><span className="health-value ok">Conectada</span></div>
              </div>
            </aside>
          </>
        );
    }
  };

  return (
    <div className="admin-premium-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-logo-box">
          <img src="/UnachLogo.png" alt="UNACH" className="admin-logo" />
        </div>
        <nav className="admin-nav">
          <button className={`admin-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')} title="Dashboard"><FaHome /></button>
          <button className={`admin-nav-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')} title="Usuarios"><FaUsers /></button>
          <button className={`admin-nav-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')} title="Estadísticas"><FaChartBar /></button>
          <button className={`admin-nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')} title="Configuración"><FaCog /></button>
        </nav>
        <button className="admin-nav-btn logout-btn" title="Cerrar Sesión"><FaSignOutAlt /></button>
      </aside>

      <div className="admin-main-wrapper">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <div className="admin-topbar-title">
            <h1>Panel de Administración</h1>
            <span className="live-status"><FaCircle /> Sistema Operativo 100%</span>
          </div>
          <div className="admin-topbar-profile">
            <button className="admin-icon-btn"><FaBell /></button>
            <div className="admin-profile-data">
              <span className="admin-name">Victor Benjamin Barrera Mendieta</span>
              <span className="admin-role">Administrador del Sistema</span>
            </div>
            <div className="admin-avatar-main">AD</div>
          </div>
        </header>

        {/* WORKSPACE DINÁMICO */}
        <div className="admin-workspace" style={activeTab !== 'dashboard' ? { gridTemplateColumns: '1fr' } : {}}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;