import { useEffect, useState } from 'react';
import api from '../api/client';
import type { Team } from '../types';

function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    api.get('/teams').then((res) => setTeams(res.data.teams || [])).catch(() => setTeams([]));
  }, []);

  return (
    <div>
      <h2>Equipos</h2>
      <div className="grid">
        {teams.map((team) => (
          <div className="card" key={team.name}>
            <h3>{team.name}</h3>
            <p>Grupo {team.group}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamsPage;
