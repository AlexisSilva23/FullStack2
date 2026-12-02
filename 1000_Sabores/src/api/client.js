const API_URL = "/api"; // Ruta relativa (sin IP, sin puerto)

export async function request(endpoint, method = "GET", body) {
  const token = localStorage.getItem("token");
  
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Construimos la URL: /api + /auth/login = /api/auth/login
  const url = `${API_URL}${endpoint}`;

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, config);

    if (response.status === 401 && token) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      window.location.href = "/inicio-sesion";
      return;
    }

    if (response.status === 204) return null;

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error en la petición:", error.message);
    throw error;
  }
}