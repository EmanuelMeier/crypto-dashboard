import CoinRow from "./CoinRow";

export default function CointTable({ coins }) {
    return (
        <table className="coin-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Moeda</th>
                    <th>Preço</th>
                    <th>24h</th>
                    <th>Volume 24h</th>
                    <th>Últimos 7 dias</th>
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