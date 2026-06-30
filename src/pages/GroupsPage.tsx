import { useEffect, useState } from 'react';
import api from '../api/client';
import type { GroupDetail } from '../types';

function GroupsPage() {
  const [groups, setGroups] = useState<GroupDetail[]>([]);

  useEffect(() => {
    api.get('/groups').then((res) => setGroups(res.data.groups || [])).catch(() => setGroups([]));
  }, []);

  return (
    <div>
      <h2>Grupos</h2>
      <div className="grid">
        {groups.map((group) => (
          <div className="card" key={group.group}>
            <h3>Grupo {group.group}</h3>
            <ul>
              {group.standings.map((team) => (
                <li key={team.team}>
                  {team.position}. {team.team} — {team.points} pts
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GroupsPage;
