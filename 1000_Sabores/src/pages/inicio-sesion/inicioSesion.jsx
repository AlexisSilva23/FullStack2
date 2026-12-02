import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/navbar/navbar';
import { useAuth } from '../../context/authContext';
import './inicioSesion.module.css';

function InicioSesion() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); // Traemos la función login real

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (correo === '' || password === '') {
      setError('Todos los campos son obligatorios');
      return;
    }

    // Llamamos al backend a través del contexto
    const resultado = await login(correo, password);

    if (resultado.ok) {
      // Si el login es exitoso, redirigimos (el contexto ya guardó el token)
      navigate('/'); 
    } else {
      setError(resultado.error);
    }
  };

  return (
    <>
      <Navbar />

      <main className="container mt-4 mb-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body p-4 mb-4">
                <img src="/img/logo.png" alt="Logo" className="logo_img d-block mx-auto mb-3" />
                <h2 className="Titulo_formulario text-center mb-4">PASTELERIA MIL SABORES</h2>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label">
                      Correo electronico
                    </label>
                    <input
                      id="correo"
                      className="form-control"
                      type="email"
                      placeholder="Ej: AntonioQuinto@duocuc.cl"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Contraseña
                    </label>
                    <input
                      id="password"
                      className="form-control"
                      type="password"
                      placeholder="Ej: 123456789"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <br />
                    <div className="d-grid">
                      <button className="btn btn-dark btn-lg" type="submit">
                        INICIAR SESION
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default InicioSesion;