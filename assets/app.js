import { renderLogin } from "./loginView.js";
import { renderMainView } from "./mainView.js";
import { renderVueloCard } from "./vueloView.js";
import { filtrarHistorico } from "./utils.js";

const API_URL = "http://localhost:4000/api";
let token = localStorage.getItem("jwt_token") || "";

const loginContainer = document.getElementById("login-container");
const mainApp = document.getElementById("main-app");

function showLogin() {
  mainApp.classList.add("hidden");
  loginContainer.innerHTML = renderLogin({});
  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();
    if (username !== "JoseManuel" || password !== "Jmmh111170") {
      document.getElementById("login-error").textContent = "Usuario o contraseña incorrectos";
      return;
    }
    // Simular login exitoso (el backend debe aceptar solo este usuario también)
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!data.ok || !data.token) throw new Error(data.message || "Login incorrecto");
      token = data.token;
      localStorage.setItem("jwt_token", token);
      loginContainer.innerHTML = "";
      showMain();
    } catch (err) {
      document.getElementById("login-error").textContent = err.message;
    }
  });
}

function logout() {
  token = "";
  localStorage.removeItem("jwt_token");
  showLogin();
}

function showMain() {
  mainApp.innerHTML = renderMainView();
  mainApp.classList.remove("hidden");
  loginContainer.innerHTML = "";
  const contenedor = document.getElementById("contenedor-vuelos");
  const contenedorHistorico = document.getElementById("contenedor-historico");
  let filtroHistorico = "";
  let inputBuscador = null;

  document.getElementById("logout-btn").addEventListener("click", logout);
  document.getElementById("vistaActual").addEventListener("click", () => {
    contenedor.classList.remove("hidden");
    contenedorHistorico.classList.add("hidden");
  });
  document.getElementById("vistaHistorico").addEventListener("click", () => {
    contenedor.classList.add("hidden");
    contenedorHistorico.classList.remove("hidden");
    renderHistorico(window._historicoData || {});
  });

  // Manejar envío del formulario para agregar vuelo/rol
  document.getElementById("form-asignacion").addEventListener("submit", async (e) => {
    e.preventDefault();
    const codigo = document.getElementById("vuelo").value.trim();
    const hora = document.getElementById("hora").value;
    const necesarios = document.getElementById("necesarios").value;
    const rol = document.getElementById("rol").value.trim();
    const presente = document.getElementById("presente").value;

    if (!codigo) {
      alert("Debes indicar el código de vuelo");
      return;
    }

    let roles = [];
    if (rol) {
      roles.push({ rol, presente });
    }

    // Si no hay hora o necesarios, intentar agregar solo el rol
    let body = { codigo, roles };
    if (hora) body.hora = hora;
    if (necesarios) body.necesarios = Number(necesarios);
    body.fecha = new Date().toISOString().split("T")[0];

    try {
      const res = await fetch(`${API_URL}/vuelos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!data.ok) {
        throw new Error(data.message || "No se pudo agregar el vuelo");
      }
      document.getElementById("form-asignacion").reset();
      await cargarVuelos();
    } catch (err) {
      alert(err.message);
    }
  });

  async function cargarVuelos() {
    contenedor.innerHTML = "";
    try {
      const res = await fetch(`${API_URL}/vuelos`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.message || "Error al cargar vuelos");
      // Separar vuelos actuales e histórico por fecha
      const hoy = new Date().toISOString().split("T")[0];
      const actuales = data.vuelos.filter((v) => v.fecha === hoy);
      const historico = {};
      data.vuelos.filter((v) => v.fecha !== hoy).forEach((v) => (historico[v.codigo] = v));
      // Renderizar vuelos actuales
      actuales.forEach((v) => {
        contenedor.innerHTML += renderVueloCard(v);
      });
      // Guardar histórico para el buscador
      window._historicoData = historico;
    } catch (err) {
      contenedor.innerHTML = `<div class='text-red-500'>${err.message}</div>`;
    }
  }

  function renderHistorico(historicoData) {
    contenedorHistorico.innerHTML = `
      <h2 class="text-xl font-bold mb-3 text-center">📜 Histórico de vuelos</h2>
      <div class="flex justify-center mb-4">
        <input id="buscador-historico" type="search" placeholder="Buscar vuelo, fecha o rol..." class="border rounded-lg p-2 w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300" value="${filtroHistorico.replace(
          /"/g,
          "&quot;"
        )}">
      </div>
      <div class="historico-grid grid gap-4">
        <div id="historico-list"></div>
      </div>
    `;
    inputBuscador = document.getElementById("buscador-historico");
    inputBuscador.addEventListener("input", (e) => {
      filtroHistorico = e.target.value;
      renderHistoricoList(historicoData);
    });
    renderHistoricoList(historicoData);
  }

  function renderHistoricoList(historicoData) {
    const historicoFiltrado = filtrarHistorico(historicoData, filtroHistorico);
    const historicoList = document.getElementById("historico-list");
    historicoList.innerHTML =
      Object.keys(historicoFiltrado).length === 0
        ? '<div class="col-span-2 text-center text-gray-500">No hay vuelos en el histórico.</div>'
        : Object.keys(historicoFiltrado)
            .map((v) => renderVueloCard(historicoFiltrado[v]))
            .join("");
  }

  cargarVuelos();

  // Popup personalizado para confirmación
  function showConfirmPopup(message, onConfirm) {
    // Elimina cualquier popup anterior
    const old = document.getElementById("popup-confirm");
    if (old) old.remove();
    const popup = document.createElement("div");
    popup.id = "popup-confirm";
    popup.innerHTML = `
      <div class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-lg p-6 max-w-xs w-full text-center">
          <div class="mb-4 text-lg">${message}</div>
          <div class="flex justify-center gap-4">
            <button id="popup-confirm-yes" class="bg-red-600 hover:bg-red-700 text-white rounded px-4 py-2">Sí, borrar</button>
            <button id="popup-confirm-no" class="bg-gray-300 hover:bg-gray-400 text-gray-800 rounded px-4 py-2">Cancelar</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(popup);
    document.getElementById("popup-confirm-yes").onclick = () => {
      popup.remove();
      onConfirm();
    };
    document.getElementById("popup-confirm-no").onclick = () => popup.remove();
  }

  // Delegar eventos para eliminar roles y vuelos
  mainApp.addEventListener("click", async (e) => {
    // Eliminar vuelo
    if (e.target.classList.contains("delete-vuelo-btn")) {
      const vueloId = e.target.getAttribute("data-vuelo");
      showConfirmPopup("¿Estás seguro de que quieres eliminar este vuelo? Esta acción no se puede deshacer.", async () => {
        try {
          const res = await fetch(`${API_URL}/vuelos/${vueloId}`, { method: "DELETE" });
          const data = await res.json();
          if (!data.ok) throw new Error(data.message || "No se pudo eliminar el vuelo");
          await cargarVuelos();
        } catch (err) {
          alert(err.message);
        }
      });
    }
    // Eliminar rol
    if (e.target.classList.contains("delete-rol-btn")) {
      const vueloId = e.target.getAttribute("data-vuelo");
      const rolIdx = e.target.getAttribute("data-rolidx");
      showConfirmPopup("¿Estás seguro de que quieres eliminar este rol del vuelo?", async () => {
        try {
          const res = await fetch(`${API_URL}/vuelos/${vueloId}/rol/${rolIdx}`, { method: "DELETE" });
          const data = await res.json();
          if (!data.ok) throw new Error(data.message || "No se pudo eliminar el rol");
          await cargarVuelos();
        } catch (err) {
          alert(err.message);
        }
      });
    }
  });
}

if (!token) {
  showLogin();
} else {
  showMain();
}
