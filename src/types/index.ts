export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: string;
}

export interface Match {
  id: number;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number | null;
  awayScore?: number | null;
  status: string;
  stage: string;
  group?: string;
}

export interface GroupStanding {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface GroupDetail {
  group: string;
  teams: string[];
  standings: GroupStanding[];
  matches: Match[];
}

export interface Team {
  name: string;
  group: string;
  flag?: string;
}
