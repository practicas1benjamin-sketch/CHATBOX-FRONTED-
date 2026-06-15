import React from 'react';
import { FaChartLine, FaDownload } from 'react-icons/fa';

function AdminAnalytics() {
  return (
    <section className="admin-content-area" style={{ width: '100%', padding: '40px' }}>
      <div className="section-header">
        <h2>Reportes y Estadísticas</h2>
        <button className="btn-outline-gold-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaDownload /> Exportar PDF
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="admin-panel-section" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FaChartLine size={50} color="#eab308" style={{ marginBottom: '15px', opacity: 0.5 }} />
          <h3 style={{ color: '#fff', marginBottom: '5px' }}>Sesiones por Mes</h3>
          <p style={{ color: '#64748b', fontSize: '13px' }}>El gráfico se renderizará aquí</p>
        </div>
        
        <div className="admin-panel-section" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FaChartLine size={50} color="#10b981" style={{ marginBottom: '15px', opacity: 0.5 }} />
          <h3 style={{ color: '#fff', marginBottom: '5px' }}>Top Asesores Activos</h3>
          <p style={{ color: '#64748b', fontSize: '13px' }}>El gráfico se renderizará aquí</p>
        </div>
      </div>
    </section>
  );
}

export default AdminAnalytics;