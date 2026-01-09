import { matchupsdata } from '../../matchupdata';

/**
 * Lógica Larry Legend:
 * Encuentra el puntaje más alto entre todos los ganadores de cada semana.
 */
export const larryLegendData = [
  matchupsdata[0].official_results.map(week => {
    // Buscamos el juego que tenga el score más alto entre los ganadores de esa semana
    const bestGame = week.games.reduce((prev, current) => {
      return (current.score > prev.score) ? current : prev;
    });

    return {
      week: week.matchup,
      team: bestGame.winner,
      score: bestGame.score
    };
  })
];