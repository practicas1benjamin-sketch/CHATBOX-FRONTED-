import React from 'react';
import { FaSearch, FaEdit, FaTrash, FaUserPlus } from 'react-icons/fa';

function AdminUsers() {
  return (
    <section className="admin-content-area" style={{ width: '100%', padding: '40px' }}>
      <div className="section-header">
        <h2>Gestión de Usuarios</h2>
        <button className="btn-outline-gold-sm" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaUserPlus /> Nuevo Usuario
        </button>
      </div>

      <div className="admin-panel-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div className="inbox-search" style={{ width: '300px', margin: 0 }}>
            <FaSearch className="search-icon" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            <input type="text" placeholder="Buscar por matrícula o nombre..." style={{ width: '100%', padding: '10px 15px 10px 40px', background: '#0f111a', border: '1px solid #262b40', borderRadius: '10px', color: '#fff' }}/>
          </div>
          <select style={{ background: '#0f111a', border: '1px solid #262b40', color: '#fff', padding: '10px 15px', borderRadius: '10px' }}>
            <option>Todos los roles</option>
            <option>Asesores</option>
            <option>Alumnos</option>
          </select>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Matrícula / ID</th>
                <th>Rol</th>
                <th>Facultad / Semestre</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><div className="user-cell"><div className="mini-avatar">L</div><span>Ing. Laura Méndez</span></div></td>
                <td>DOC-4458</td>
                <td><span className="type-badge type-advisor">Asesor</span></td>
                <td>Ingeniería de Software</td>
                <td>
                  <button className="admin-icon-btn action-btn"><FaEdit /></button>
                  <button className="admin-icon-btn action-btn" style={{color: '#ef4444', marginLeft: '10px'}}><FaTrash /></button>
                </td>
              </tr>
              <tr>
                <td><div className="user-cell"><div className="mini-avatar">J</div><span>Juan Carlos Pérez</span></div></td>
                <td>A210345</td>
                <td><span className="type-badge type-student">Alumno</span></td>
                <td>5to Semestre</td>
                <td>
                  <button className="admin-icon-btn action-btn"><FaEdit /></button>
                  <button className="admin-icon-btn action-btn" style={{color: '#ef4444', marginLeft: '10px'}}><FaTrash /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminUsers;