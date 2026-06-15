import React, { useState } from 'react';
import '../styles/Login.css';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError(""); 
    const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });
      if (response.ok) {
        const data = await response.json();
        if (email.includes('admin')) {
          navigate('/admin');
        } else {
          navigate('/advisor');
        }
      } else {
        setError("Credenciales incorrectas. Por favor, inténtalo de nuevo.");
      }
    };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        
        {/* Lado izquierdo: Formulario */}
        <div className="login-form-section">
          <div className="login-header-box">
            <img src="/UnachLogo.png" alt="UNACH Logo" className="unach-logo-img" />
            <h1>¡Bienvenido de nuevo!</h1>
            <p className="subtitle">Ingresa tus credenciales para acceder al sistema</p>
          </div>
          
          <form onSubmit={handleLogin} className="login-form">
            
            {/* Mensaje de error si las credenciales fallan */}
            {error && <div className="login-error-message">{error}</div>}

            <div className="input-group-premium">
              <label>Correo Electrónico</label>
              <div className="input-wrapper-icon">
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  placeholder="ejemplo@unach.mx" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>
            
            <div className="input-group-premium">
              <label>Contraseña</label>
              <div className="input-wrapper-icon">
                <FaLock className="input-icon" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>
            
            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" className="custom-checkbox" /> 
                <span>Recordarme</span>
              </label>
              <a href="#" className="forgot-password">¿Olvidaste tu contraseña?</a>
            </div>
            
            <button type="submit" className="btn-signin-premium">
              Iniciar Sesión
            </button>
            
            
          </form>
        </div>

        {/* Lado derecho: Panel de Impacto Visual */}
        <div className="login-image-section">
          <div className="glow-sphere-1"></div>
          <div className="glow-sphere-2"></div>
          <div className="mascot-container">
            <img src="/image_6f30bb.png" alt="Mascota UNACH Jaguar" className="jaguar-mascot-premium" />
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default Login;