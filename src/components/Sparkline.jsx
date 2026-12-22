import { LineChart, Line, YAxis } from "recharts";

export default function Sparkline({ prices, positive }) {
    // Recharts espera um array de objetos, não de números soltos
    const data = prices.map((price, index) => ({ index, price }));

    return (
        <LineChart width={120} height={40} data={data}>
            {/* domain evita que o gráfico comece em zero e fique achatado */}
            <YAxis hide domain={["dataMin", "dataMax"]} />
            <Line 
                type="monotone"
                dataKey="price"
                stroke={positive ? "#16c784" : "#ea3943"}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
            />
        </LineChart>
    );
}