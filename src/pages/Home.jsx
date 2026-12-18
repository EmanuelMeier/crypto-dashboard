import { useCoins } from "../hooks/useCoins";

export default function Home() {
  const { data, isLoading, isError, error } = useCoins("brl");

  // Trata os estados de carregamento e erro
  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro: {error.message}</p>;

  return (
    <div>
      <h1>Crypto Dashboard</h1>
      <ul>
        {/* Lista as criptomoedas e seus preços */}
        {data.map((coin) => (
          <li key={coin.id}>
            {coin.market_cap_rank}. {coin.name} (
            {coin.symbol.toUpperCase()}) -{" "}
            {coin.current_price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}
