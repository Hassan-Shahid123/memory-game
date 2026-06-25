import { useEffect, useState } from "react";
import Gallery from "./components/Gallery";
import "./App.css";

function shuffleArr(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  const score = clickedIds.length;

  useEffect(() => {
    const pokemonIds = [25, 6, 1, 4, 7, 39, 52, 54, 143, 133, 150, 448];
    async function loadPokemons() {
      const promises = pokemonIds.map((id) => {
        return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(
          (response) => response.json(),
        );
      });

      const responseData = await Promise.all(promises);
      
      const data = responseData.map((obj) => {
        return {
          id: obj.id,
          name: obj.name,
          url: obj.sprites.other.home.front_default,
        };
      });
  
      setPokemons(data);
    }

    loadPokemons();
  }, []);

  function handleClick(id) {
    if(clickedIds.length === 12) {
      setClickedIds([]);
      alert("Congratulations! You won!");
      return;
    }
    if (clickedIds.includes(id)) {
      if (score > bestScore) setBestScore(score);

      setClickedIds([]);
      alert("You clicked this card again!");
      return;
    }

    const newClickedIds = [...clickedIds];
    newClickedIds.push(id);
    setClickedIds(newClickedIds);
    const arr = [...pokemons];
    const shuffledArr = shuffleArr(arr);
    setPokemons(shuffledArr);
  }

  return (
    <div className="main">
      <h1 className="title">Pokemon Memory Game</h1>
      <p className="description">
        Get points by clicking on an image but don't click on any more than
        once!
      </p>

      <div className="scoreboard">
        <span>Score: {score}</span>
        <span>Best Score: {bestScore}</span>
      </div>
      <Gallery pokemons={pokemons} handleClick={handleClick}></Gallery>
    </div>
  );
}
