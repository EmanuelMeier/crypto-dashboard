import { useMemo, useState } from "react";
import { useCoins } from "../hooks/useCoins";
import CointTable from "../components/CoinTable";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const { data, isLoading, isError, error } = useCoins("brl");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "market_cap_rank", direction: "asc" });

  //Hooks precisam vir antes dos returns condicionais abaixo
  const visibleCoins = useMemo(() => {
    if (!data) return [];

    const term = search.trim().toLowerCase();
    const filtered = data.filter(
      (coin) => 
        coin.name.toLowerCase().includes(term) ||
        coin.symbol.toLowerCase().includes(term)
    );

    // Cópia com [...] porque sort() altera o array original
    return [...filtered].sort((a, b) => {
      // A API pode devolver null (ex: variação de moeda recém-listada)
      const diff = (a[sort.key] ?? 0) - (b[sort.key] ?? 0);
    return sort.direction === "asc" ? diff : -diff;
    }); 
  }, [data, search, sort]);

  function handleSort(key) {
    setSort((prev) => 
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: key === "market_cap_rank" ? "asc" : "desc" }
    );
  }

  // Trata os estados de carregamento e erro
  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro: {error.message}</p>;

  return (
    <main className="container">
      <h1>Crypto Dashboard</h1>
      <SearchBar value={search} onChange={setSearch} />

      {visibleCoins.length === 0 ? (
        <p className="empty">Nenhuma moeda encontrada.</p>
      ) : (
        <CointTable coins={visibleCoins} sort={sort} onSort={handleSort} />
      )}
    </main>      
  );
}
