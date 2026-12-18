// ============================================================
// Custom hook: encapsula a lógica de buscar as moedas.
// Os componentes só chamam useCoins() e não precisam saber
// como os dados são buscados, cacheados ou atualizados.
// ============================================================

import { useQuery } from "@tanstack/react-query";
import { getMarketCoins } from "../api/coingecko";

/**
 * Hook que busca a lista de moedas usando React Query.
 *
 * O React Query cuida de:
 *  - estados de loading e erro
 *  - cache dos dados (evita requisições repetidas)
 *  - atualização automática em segundo plano
 *
 * @param {string} currency - Moeda de referência dos preços
 */
export function useCoins(currency = "brl") {
    return useQuery({
      // queryKey identifica esta consulta no cache.
      // Se "currency" mudar, o React Query entende que é outra consulta
      // e busca os dados de novo.
      queryKey: ["coins", currency],

      // Função que de fato busca os dados
      queryFn: () => getMarketCoins(currency),

      // Por quanto tempo (ms) os dados são considerados "frescos".
      // Dentro desse tempo, o cache é usado sem nova requisição.
      staleTime: 60 * 1000, // 1 minuto
    });
}