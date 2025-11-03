// vueloView.js
export function renderVueloCard(vuelo) {
  const presentes = vuelo.roles ? vuelo.roles.filter((r) => r.presente && r.presente.includes("✅")).length : 0;
  const vueloId = escapeHTML(vuelo._id || vuelo.codigo);
  let rolesHtml = "";
  if (vuelo.roles && vuelo.roles.length > 0) {
    rolesHtml = vuelo.roles
      .map(
        (r, idx) => `
      <tr>
        <td class='border p-2'>${escapeHTML(r.rol)}</td>
        <td class='border p-2 text-center ${r.presente && r.presente.includes("✅") ? "text-green-600" : "text-red-500"}'>${escapeHTML(r.presente)}</td>
        <td class='border p-2 text-center'>
          <button class="delete-rol-btn bg-red-400 hover:bg-red-600 text-white rounded px-2 py-1" data-vuelo="${vueloId}" data-rolidx="${idx}" title="Eliminar rol">🗑️</button>
        </td>
      </tr>
    `
      )
      .join("");
  } else {
    rolesHtml = `<tr><td colspan='3' class='border p-2 text-center text-gray-400'>Sin roles asignados</td></tr>`;
  }
  return `
    <div class='historico-card border rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-blue-50 shadow mb-2'>
      <div class='flex justify-between items-center mb-2'>
        <h3 class='text-lg font-semibold text-blue-700'>✈️ Vuelo ${escapeHTML(vuelo.codigo)}</h3>
        <span class='text-gray-600 text-sm'>${escapeHTML(vuelo.fecha || "")}</span>
        <button class="delete-vuelo-btn bg-red-500 hover:bg-red-700 text-white rounded px-2 py-1 ml-2" data-vuelo="${vueloId}" title="Eliminar vuelo">🗑️</button>
      </div>
      <div class='mb-2 text-gray-700'>
        <span class='inline-block mr-4'>🕒 <span class='font-semibold'>${escapeHTML(vuelo.hora || "No definida")}</span></span>
        <span class='inline-block mr-4'>👥 Necesarios: <span class='font-semibold'>${escapeHTML(String(vuelo.necesarios ?? "No definido"))}</span></span>
        <span class='inline-block'>✅ Presentes: <span class='font-semibold text-green-600'>${presentes}</span></span>
      </div>
      <table class='w-full border-collapse mt-2'>
        <thead>
          <tr class='bg-blue-100'>
            <th class='border p-2'>Rol</th>
            <th class='border p-2'>Estado</th>
            <th class='border p-2'>Acción</th>
          </tr>
        </thead>
        <tbody>
          ${rolesHtml}
        </tbody>
      </table>
    </div>
  `;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
