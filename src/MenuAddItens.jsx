import CampoAddItens from "./CampoAddItens";
import CampoEstatisticas from "./CampoEstatisticas";
import CampoListarItens from "./CampoListarItens";
import NavBar from "./NavBar";

function MenuAddItens({
  produtos,
  onAddProduto,
  onProdutoClick,
  onDeleteProdutoClick,
}) {
  return (
    <>
      <NavBar />

      <div className="flex h-screen p-10 gap-10 items-start">
        <div className="flex flex-col gap-6 w-80 shrink-0">
          <CampoAddItens onAddProduto={onAddProduto} />
          <CampoEstatisticas produtos={produtos} />
        </div>

        <div className="flex-1 min-w-0">
          <CampoListarItens
            produtos={produtos}
            onProdutoClick={onProdutoClick}
            onDeleteProdutoClick={onDeleteProdutoClick}
          />
        </div>
      </div>
    </>
  );
}

export default MenuAddItens;
