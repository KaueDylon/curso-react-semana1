import { Check, X } from "lucide-react";

function LinhaProduto({ produto, onProdutoClick, onDeleteProdutoClick }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <div
          className={`flex-1 bg-white rounded-md h-10 px-3 flex items-center ${
            produto.vendido ? "line-through" : ""
          }`}
        >
          {produto.nome}
        </div>

        <div className="w-12 bg-white rounded-md h-10 flex items-center justify-center">
          {produto.quantidade}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onProdutoClick(produto.id)}
            className="bg-white p-2 rounded-md cursor-pointer"
          >
            <Check size={18} />
          </button>

          <button
            onClick={() => onDeleteProdutoClick(produto.id)}
            className="bg-white p-2 rounded-md cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </>
  );
}

export default LinhaProduto;
