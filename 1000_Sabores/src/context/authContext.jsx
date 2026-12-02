import { createContext, useContext, useEffect, useState } from "react";
import { login as apiLogin, registro as apiRegistro } from "../api/authApi";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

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
  const [usuario, setUsuario] = useState(() => {
    const userGuardado = localStorage.getItem("usuario");
    return userGuardado ? JSON.parse(userGuardado) : null;
  });
  
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  useEffect(() => {
    if (token && usuario) {
      localStorage.setItem("token", token);
      localStorage.setItem("usuario", JSON.stringify(usuario));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
    }
  }, [token, usuario]);

  const login = async (correo, contrasena) => {
    try {
      const response = await apiLogin(correo, contrasena);
      const nuevoToken = response.token;
      setToken(nuevoToken);

      const payload = decodificarToken(nuevoToken);
      
      // ESTO ES LO QUE NOS DIRÁ QUÉ ROL TIENE EL USUARIO
      console.log("PAYLOAD COMPLETO DEL TOKEN:", payload); 

      // Aseguramos que el rol se guarde correctamente
      const nuevoUsuario = {
        correo: payload.sub,
        rol: payload.rol || "ROLE_CLIENTE", // Fallback por si acaso
        nombre: correo.split('@')[0],
      };
      
      setUsuario(nuevoUsuario);
      return { ok: true };
      
    } catch (error) {
      return { ok: false, error: error.message || "Credenciales incorrectas" };
    }
  };

  const registrar = async (datos) => {
    try {
      await apiRegistro(datos);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message || "Error al registrar usuario" };
    }
  };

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