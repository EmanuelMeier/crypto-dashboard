// ============================================================
// Camada de API: concentra TODAS as chamadas à CoinGecko.
// Assim, se a API mudar, só este arquivo precisa ser alterado.
// ============================================================

// URL base da API. Todos os endpoints partem dela.
const BASE_URL = "https://api.coingecko.com/api/v3";

/**
 * Função genérica que faz a requisição e trata erros.
 * Todas as outras funções deste arquivo usam ela, evitando repetir código.
 *
 * @param {string} path - Caminho do endpoint (ex: "/coins/markets?...")
 * @returns {Promise<any>} - Os dados da resposta já convertidos de JSON
 */

async function request(path) {
    // fetch faz a chamada HTTP e devolve uma Promise com a resposta
    const res = await fetch(`${BASE_URL}${path}`)

    // fetch NÃO lança erro para status como 404 ou 429,
    // então precisamos verificar manualmente com res.ok
    if (!res.ok) {
        throw new Error(`Erro ${res.status} ao buscar dados da CoinGecko`);
    }

    // Converte o corpo da resposta (texto JSON) em objeto/array JavaScript
    return res.json();
}
/**
 * Busca a lista de moedas ordenadas por capitalização de mercado.
 *
 * @param {string} currency - Moeda de referência dos preços ("brl", "usd"...)
 * @param {number} perPage  - Quantas moedas trazer (padrão: 50)
 */
export function getMarketCoins(currency = "brl", perPage = 50) {
  return request(
    `/coins/markets` +
      `?vs_currency=${currency}` +          // preços na moeda escolhida
      `&order=market_cap_desc` +            // da maior para a menor capitalização
      `&per_page=${perPage}` +              // quantidade de resultados
      `&page=1` +                           // primeira página
      `&sparkline=true` +                   // inclui dados do mini-gráfico (7 dias)
      `&price_change_percentage=24h`        // inclui a variação percentual em 24h
  );
}