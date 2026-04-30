import { useState } from "react";

function useUtilsProdutos() {
  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "café",
      quantidade: 10,
      vendido: false,
    },
    {
      id: 2,
      nome: "coisas",
      quantidade: 20,
      vendido: false,
    },
    {
      id: 3,
      nome: "java",
      quantidade: 60,
      vendido: false,
    },
  ]);

  function onAddProduto(nome, quantidade) {
    const newProduto = {
      id: produtos.length + 2,
      nome: nome,
      quantidade: quantidade,
      vendido: false,
    };

    setProdutos([...produtos, newProduto]);
  }

  function onProdutoClick(produtoId) {
    const newProduto = produtos.map((produto) => {
      if (produto.id == produtoId) {
        return { ...produto, vendido: !produto.vendido };
      }

      return produto;
    });
    setProdutos(newProduto);
  }

  function onDeleteProdutoClick(produtoId) {
    const newProduto = produtos.filter((produto) => produto.id != produtoId);
    setProdutos(newProduto);
  }

  return {
    produtos,
    onAddProduto,
    onProdutoClick,
    onDeleteProdutoClick,
  };
}

export default useUtilsProdutos;
