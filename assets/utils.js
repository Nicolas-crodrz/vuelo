// Aquí puedes agregar funciones JS reutilizables para la app
export function filtrarHistorico(historico, filtro) {
  if (!filtro) return historico;
  const filtroLower = filtro.toLowerCase();
  return Object.fromEntries(
    Object.entries(historico).filter(
      ([k, v]) => k.toLowerCase().includes(filtroLower) || (v.fecha && v.fecha.includes(filtro)) || (v.roles && v.roles.some((r) => r.rol.toLowerCase().includes(filtroLower)))
    )
  );
}
