import Card from "./Card";
import "../styles/Gallery.css";

export default function Gallery({pokemons, handleClick}) {
    return (
        <div className="gallery">
            {pokemons.map(pokemon => {
                return <Card key={pokemon.id} pokemon={pokemon} handleClick={handleClick}></Card>
            })}
        </div>
    );
}