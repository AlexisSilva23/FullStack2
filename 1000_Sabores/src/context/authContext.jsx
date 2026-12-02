import { createContext, useContext, useEffect, useState } from "react";
import { login as apiLogin, registro as apiRegistro } from "../api/authApi";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// Función auxiliar para decodificar el token JWT
const decodificarToken = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    return null;
  }
};

export function AuthProvider({ children }) {
  // Inicializamos el estado leyendo de localStorage (Persistencia)
  const [usuario, setUsuario] = useState(() => {
    const userGuardado = localStorage.getItem("usuario");
    return userGuardado ? JSON.parse(userGuardado) : null;
  });
  
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  // Efecto para mantener sincronizado el localStorage con el estado
  useEffect(() => {
    if (token && usuario) {
      localStorage.setItem("token", token);
      localStorage.setItem("usuario", JSON.stringify(usuario));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
    }
  }, [token, usuario]);

  // Función de Login conectada al backend
  const login = async (correo, contrasena) => {
    try {
      // Llamamos al microservicio de usuarios
      const response = await apiLogin(correo, contrasena);
      
      // response contiene: { token, tipo, expiraEn }
      const nuevoToken = response.token;
      setToken(nuevoToken);

      // Decodificamos el token para obtener el rol y el correo (subject)
      const payload = decodificarToken(nuevoToken);
      
      // Creamos un objeto usuario básico con lo que nos dio el token
      const nuevoUsuario = {
        correo: payload.sub,
        rol: payload.rol,
        nombre: correo.split('@')[0], // Como no tenemos el nombre real en el token, usamos la primera parte del correo
      };
      
      setUsuario(nuevoUsuario);
      return { ok: true };
      
    } catch (error) {
      return { ok: false, error: error.message || "Credenciales incorrectas" };
    }
  };

  // Función de Registro conectada al backend
  const registrar = async (datos) => {
    try {
      // datos = { nombre, apellido, correo, contrasena, rut }
      await apiRegistro(datos);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message || "Error al registrar usuario" };
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    setUsuario(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, token, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}