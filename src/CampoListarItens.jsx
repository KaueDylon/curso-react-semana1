import LinhaProduto from "./LinhaProduto";
import { useState } from "react";

function CampoListarItens({ produtos, onProdutoClick, onDeleteProdutoClick }) {
  const [filtro, setFiltro] = useState("todos");

  function filtroChange(e) {
    setFiltro(e.target.value);
  }

  return (
    <div className="flex-2 bg-[#525450] shadow rounded-md p-4 space-y-5">
      <div className="flex items-center gap-3">
        <h3 className="text-white whitespace-nowrap">Filtros</h3>

        <select
          className="flex-1 rounded-lg bg-white px-3 py-2"
          value={filtro}
          onChange={filtroChange}
        >
          <option value="todos">Todos</option>
          <option value="pendentes">Pendentes</option>
          <option value="vendidos">Vendidos</option>
        </select>
      </div>
      <p className="text-white">Nome</p>

      {produtos
        .filter((produto) => {
          if (filtro === "todos") return true;
          if (filtro === "vendidos") return produto.vendido;
          if (filtro === "pendentes") return !produto.vendido;
        })
        .map((produto) => (
          <LinhaProduto
            key={produto.id}
            produto={produto}
            onProdutoClick={onProdutoClick}
            onDeleteProdutoClick={onDeleteProdutoClick}
          />
        ))}

      {/* {produtos.map((produto) => (
        <LinhaProduto
          key={produto.id}
          produto={produto}
          onProdutoClick={onProdutoClick}
          onDeleteProdutoClick={onDeleteProdutoClick}
        />
      ))} */}
    </div>
  );
}

export default CampoListarItens;
