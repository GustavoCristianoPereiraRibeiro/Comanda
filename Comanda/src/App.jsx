import Comanda from "../../components/Comanda";
import styles from "./app.module.css";

function App() {
  const pedidos = [
    { id: 1, nome: "Coca-Cola", precoUnitario: 5.00, quantidade: 2 },
    { id: 2, nome: "Pizza Margherita", precoUnitario: 25.00, quantidade: 1 },
    { id: 3, nome: "Salada Caesar", precoUnitario: 15.00, quantidade: 1 },
    { id: 4, nome: "Suco de Laranja", precoUnitario: 7.50, quantidade: 3 },
  ];

  const valorTotal = pedidos.reduce((acc, item) => {
    return acc + (item.precoUnitario * item.quantidade);
  }, 0);

  const taxaServico = valorTotal * 0.1;



 return (
    <div className={styles.container}>
      <h1 className={styles.tituloPrincipal}>Lanchonete React 🍔</h1>
      
      {/* Passando a nossa lista de itens para a prop "pedidos" */}
      <Comanda pedidos={pedidos} taxaServico={taxaServico} />
    </div>
  );
}

export default App;
