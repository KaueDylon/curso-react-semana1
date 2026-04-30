function CampoEstatisticas({ produtos }) {
  const total = produtos.length;

  const vendidos = produtos.filter((p) => p.vendido).length;

  const pendentes = produtos.filter((p) => !p.vendido).length;

  return (
    <div className="grid gap-2 text-center">
      <div className="bg-[#59a7eb] p-2">Total: {total}</div>
      <div className="bg-[#59a7eb] rounded p-2">Vendidos: {vendidos}</div>
      <div className="bg-[#59a7eb] rounded p-2">Pendentes: {pendentes}</div>
    </div>
  );
}

export default CampoEstatisticas;
