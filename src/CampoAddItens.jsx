import { useState } from "react";

function CampoAddItens({ onAddProduto }) {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  return (
    <>
      <div className="flex justify-center flex-col flex-1 h-60 shadow bg-[#59a7eb] rounded-md">
        <div className="flex justify-center items-center pb-5">
          <h1 className="font-bold items-center justify-center w-1/2  text-center py-2 bg-white rounded-md">
            Insira os itens:
          </h1>
        </div>

        <div className="flex space-y-4 flex-col justify-center items-center">
          <div className="space-x-5">
            <label className="">Nome</label>
            <input
              className="border-white rounded-md bg-white"
              type="text"
              placeholder=" Insira o nome..."
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </div>

          <div className="space-x-5">
            <label>Qtnd.</label>
            <input
              className="border-white rounded-md bg-white"
              type="text"
              placeholder=" Insira a quantidade..."
              value={quantidade}
              onChange={(event) => setQuantidade(event.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-center items-center pt-5">
          <button
            onClick={() => {
              if (!nome.trim() || !quantidade.trim()) {
                return alert("Erro! Os campos não foram preenchidos.");
              }
              onAddProduto(nome, quantidade);
              setNome("");
              setQuantidade("");
            }}
            className="bg-green-600 rounded-md w-20 h-10 text-white shadow cursor-pointer"
          >
            Salvar
          </button>
        </div>
      </div>
    </>
  );
}

export default CampoAddItens;
