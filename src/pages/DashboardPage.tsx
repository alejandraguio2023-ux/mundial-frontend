  import { useEffect, useState } from 'react';
  import api from '../api/client';
  import type { Match } from '../types';

  function DashboardPage() {
    const [matches, setMatches] = useState<Match[]>([]);

    useEffect(() => {
      api.get('/matches/upcoming').then((res) => setMatches(res.data.matches || [])).catch(() => setMatches([]));
    }, []);

    return (
      <div>
        <h2>Dashboard</h2>
        <p>Próximos partidos y programación del torneo.</p>
        <div className="grid">
          {matches.slice(0, 5).map((match) => (
            <div className="card" key={match.id}>
              <strong>{match.homeTeam}</strong> vs <strong>{match.awayTeam}</strong>
              <p>
                {match.date} · {match.time}
              </p>
              <span>{match.stage}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  export default DashboardPage;
