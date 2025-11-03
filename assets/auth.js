// Utilidad para autenticación simple
const PASSWORD_KEY = "vuelo_app_pass";
const SESSION_KEY = "vuelo_app_session";
const PASSWORD = "vuelo2025"; // Cambia esta contraseña para mayor seguridad

export function checkAuth() {
  return sessionStorage.getItem(SESSION_KEY) === "ok";
}

export function login(pass) {
  if (pass === PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "ok");
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}
