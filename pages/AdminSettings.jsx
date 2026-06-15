import React from 'react';
import { FaServer, FaShieldAlt, FaSave } from 'react-icons/fa';

function AdminSettings() {
  return (
    <section className="admin-content-area" style={{ width: '100%', padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <div className="section-header">
        <h2>Configuración del Sistema</h2>
        <button className="btn-send-gold" style={{ borderRadius: '8px', padding: '0 20px', width: 'auto', height: '40px', display: 'flex', gap: '10px' }}>
          <FaSave /> Guardar Cambios
        </button>
      </div>

      <div className="admin-panel-section" style={{ marginBottom: '20px' }}>
        <h3 style={{ color: '#eab308', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <FaShieldAlt /> Seguridad y Accesos
        </h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #262b40', paddingBottom: '15px' }}>
          <div>
            <h4 style={{ color: '#fff', margin: '0 0 5px' }}>Aprobación Manual de Usuarios</h4>
            <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>Requerir que un administrador apruebe las cuentas nuevas.</p>
          </div>
          <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', accentColor: '#eab308' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ color: '#fff', margin: '0 0 5px' }}>Restringir por Dominio Institucional</h4>
            <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>Solo correos terminados en @unach.mx podrán registrarse.</p>
          </div>
          <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', accentColor: '#eab308' }} />
        </div>
      </div>

      <div className="admin-panel-section">
        <h3 style={{ color: '#3b82f6', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <FaServer /> Estado Operativo
        </h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ color: '#fff', margin: '0 0 5px' }}>Modo Mantenimiento</h4>
            <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>Desactiva el acceso a alumnos y asesores temporalmente.</p>
          </div>
          <input type="checkbox" style={{ width: '20px', height: '20px', accentColor: '#ef4444' }} />
        </div>
      </div>
    </section>
  );
}

export default AdminSettings;