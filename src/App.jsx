import "./App.css";
import MenuAddItens from "./MenuAddItens";
import useUtilsProdutos from "./hooks/useUtilsProdutos";

function App() {
  const { produtos, onAddProduto, onProdutoClick, onDeleteProdutoClick } =
    useUtilsProdutos();

  return (
    // 'Descomentar' para renderizar SEMANA-1
    <>
      <MenuAddItens
        produtos={produtos}
        onAddProduto={onAddProduto}
        onProdutoClick={onProdutoClick}
        onDeleteProdutoClick={onDeleteProdutoClick}
      ></MenuAddItens>
    </>
  );
}

export default App;
