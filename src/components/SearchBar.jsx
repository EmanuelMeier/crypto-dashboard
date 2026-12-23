export default function SearchBar({ value, onChange }) {
    return (
        <input 
            type="search"
            className="search-bar"
            placeholder="Buscar por nome ou símbolo (ex: bitcoin, BTC)"
            value={value}
            onChange={(e) => onChange(e.target.value)} 
        />
    );
}