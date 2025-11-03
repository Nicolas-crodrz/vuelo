// loginView.js
export function renderLogin({ onLogin, onRegister }) {
  return `
    <div class="bg-white p-6 rounded-xl shadow max-w-sm w-full">
      <h2 class="text-xl font-bold mb-4 text-center">Iniciar sesión</h2>
      <form id="login-form">
        <input id="login-username" type="text" placeholder="Usuario" class="border rounded p-2 w-full mb-3" required>
        <input id="login-password" type="password" placeholder="Contraseña" class="border rounded p-2 w-full mb-4" required>
        <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white rounded p-2 w-full">Entrar</button>
        <div id="login-error" class="text-red-500 text-sm mt-2"></div>
      </form>
    </div>
  `;
}
