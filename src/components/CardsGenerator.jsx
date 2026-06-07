import { useState } from "react";
import Card from "./card";

export default function CardsGenerator() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastIds, setLastIds] = useState([]);

  const handleCardClick = (id) => {
    setScore((prevScore) => {
      let newScore = prevScore + 1;

      if (lastIds.includes(id)) {
        newScore = 0;
        setLastIds([]);
      } else {
        setLastIds((prev) => [...prev, id]);
      }

      setBestScore((prevBestScore) => {
        return Math.max(prevBestScore, newScore);
      });
      console.log(newScore);
      return newScore;
    });

    setRefreshKey((prev) => prev + 1);
  };
  const cards = Array.from({ length: 6 });
  return (
    <>
      <h2>Score: {score}</h2>
      <h2>Best Score: {bestScore}</h2>

      <div className="CardsSection">
        {cards.map((_, i) => (
          <Card key={i} onClick={handleCardClick} refreshKey={refreshKey} />
        ))}
      </div>
    </>
  );
}
