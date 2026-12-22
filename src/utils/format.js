const brl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

// Notação compacta para números grandes (ex: R$ 1,2 bi)
const compactBrl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    notation: "compact",
    maximumFractionDigits: 2,
});

export const formatPrice = (value) => brl.format(value);
export const formatCompact = (value) => compactBrl.format(value);

export function formatPercent(value) {
    // A API pode devolver null parA moedas recém-listadas
    if (value == null) return "-";
    return `${value.toFixed(2)}%`;
}