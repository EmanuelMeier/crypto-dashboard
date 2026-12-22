import Sparkline from "./Sparkline";
import { formatPrice, formatCompact, formatPercent } from "../utils/format";

export default function CoinRow({ coin }) {
    const change = coin.price_change_percentage_24h;
    const isPositive = change >= 0;

    return (
        <tr>
            <td>{coin.market_cap_rank}</td>
            <td>
                <div className="coin-name">
                    <img src={coin.image} alt={coin.name} width={24} height={24}/>
                    <span>{coin.name}</span>
                    <small>{coin.symbol.toUpperCase()}</small>
                </div>
            </td>
            <td>{formatPrice(coin.current_price)}</td>
            <td className={isPositive ? "positive" : "negative"}>
                {formatPercent(change)}
            </td>
            <td>{formatCompact(coin.total_volume)}</td>
            <td>
                <Sparkline 
                    prices={coin.sparkline_in_7d.price}
                    positive={isPositive}
                />
            </td>
        </tr>
    );
}