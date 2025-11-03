// mainView.js
export function renderMainView() {
  return `
    <div class="flex justify-center space-x-4 mb-6">
      <button id="vistaActual" class="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2">Vuelos Actuales</button>
      <button id="vistaHistorico" class="bg-gray-400 hover:bg-gray-500 text-white rounded px-4 py-2">Histórico</button>
      <button id="logout-btn" class="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded px-4 py-2 ml-4">Salir</button>
    </div>
    <form id="form-asignacion" class="grid md:grid-cols-6 gap-4 mb-6">
      <input type="text" id="vuelo" placeholder="Código vuelo (JET-001)" class="border rounded p-2 col-span-1">
      <input type="time" id="hora" placeholder="Hora de salida" class="border rounded p-2 col-span-1">
      <input type="number" id="necesarios" placeholder="Total personas necesarias (solo nuevo vuelo)" class="border rounded p-2 col-span-1">
      <input type="text" id="rol" placeholder="Rol (Azafata, Piloto...)" class="border rounded p-2 col-span-1">
      <select id="presente" class="border rounded p-2 col-span-1">
        <option value="✅ Presente">✅ Presente</option>
        <option value="❌ Ausente">❌ Ausente</option>
      </select>
      <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white rounded p-2 col-span-1">Agregar</button>
    </form>
    <div id="contenedor-vuelos" class="space-y-6"></div>
    <div id="contenedor-historico" class="space-y-6 hidden"></div>
  `;
}
