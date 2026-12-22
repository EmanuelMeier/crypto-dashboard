import { useCoins } from "../hooks/useCoins";
import CointTable from "../components/CoinTable";

export default function Home() {
  const { data, isLoading, isError, error } = useCoins("brl");

  // Trata os estados de carregamento e erro
  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro: {error.message}</p>;

  return (
    <main className="container">
      <h1>Crypto Dashboard</h1>
      <CointTable coins={data} />
    </main>      
  );
}
