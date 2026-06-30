import type { Match } from '../types';

interface Props {
  match: Match;
}

export default function MatchCard({ match }: Props) {
  return (
    <div className="card">
      <h2>
        {match.homeTeam} vs {match.awayTeam}
      </h2>

      <p>
        Resultado: {match.homeScore ?? '-'} - {match.awayScore ?? '-'}
      </p>

      <p>
        {match.date} · {match.time}
      </p>

      <p>{match.stage}</p>

      <span>{match.status}</span>
    </div>
  );
}