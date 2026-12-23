import CoinRow from "./CoinRow";

const columns = [
    { key: "market_cap_rank", label: "#", sortable: true },
    { key: "name", label: "Moeda" },
    { key: "current_price", label: "Preço", sortable: true },
    { key: "price_change_percentage_24h", label: "24h", sortable: true },
    { key: "total_volume", label: "Volume 24h", sortable: true },
    { key: "sparkline", label: "Últimos 7 dias" },
];

export default function CointTable({ coins, sort, onSort }) {
    return (
        <table className="coin-table">
            <thead>
                <tr>
                    {columns.map((col) => (
                        <th
                            key={col.key}
                            className={col.sortable ? "sortable" : ""}
                            onClick={col.sortable ? () => onSort(col.key) : undefined}
                        >
                            {col.label}
                            {sort.key === col.key && (sort.direction === "asc" ? " ▲" : " ▼")}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {coins.map((coin) => (
                    <CoinRow key={coin.id} coin={coin} />
                ))}
            </tbody>
        </table>
    );
}