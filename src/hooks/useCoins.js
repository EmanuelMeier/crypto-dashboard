import { useQuery } from "@tanstack/react-query";
import { getMarketCoins } from "../api/coingecko";

// Hook responsável pela consulta das criptomoedas
export function useCoins(currency = "brl") {
  return useQuery({
    // Identifica a consulta no cache
    queryKey: ["coins", currency],

    // Busca os dados na API CoinGecko
    queryFn: () => getMarketCoins(currency),

    // Mantém os dados atualizados por 1 minuto
    staleTime: 60 * 1000,
  });
}
