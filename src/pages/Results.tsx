import { useEffect, useState } from 'react';
import { getMatches } from '../services/matchService';
import MatchCard from '../components/MatchCard';
import type { Match } from '../types';

export default function Results() {
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    getMatches()
      .then((data) => {
        setMatches(data.matches || []);
      })
      .catch(() => {
        setMatches([]);
      });
  }, []);

  return (
    <div>
      <h1>Resultados Mundial</h1>

      <div className="grid">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
          />
        ))}
      </div>
    </div>
  );
}