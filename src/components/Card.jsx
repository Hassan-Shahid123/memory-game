import "../styles/Card.css";

export default function Card({pokemon, handleClick}) {
    const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    return (
        <div className="card" onClick={() => handleClick(pokemon.id)}>
            <img src={pokemon.url} alt={name + " Image"} className="pokemon-img" />
            <span className="pokemon-name">{name}</span>
        </div>
    );
}