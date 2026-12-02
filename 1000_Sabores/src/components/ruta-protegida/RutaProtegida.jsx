import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/authContext";

function RutaProtegida({ children, rolesPermitidos }) {
  const { usuario, token } = useAuth();

  // 1. Si no está logueado, al login
  if (!token) {
    return <Navigate to="/inicio-sesion" replace />;
  }

  // 2. Si la ruta requiere roles específicos y el usuario no los tiene
  if (rolesPermitidos && !rolesPermitidos.includes(usuario?.rol)) {
    // Si es admin, lo mandamos a su panel. Si es cliente, al inicio.
    if (usuario?.rol === "ROLE_ADMIN") {
      return <Navigate to="/home-admin" replace />;
    }
    return <Navigate to="/" replace />;
  }

  // 3. Si pasa las validaciones, mostramos el componente
  return children;
}

export default RutaProtegida;