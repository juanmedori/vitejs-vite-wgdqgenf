// ARCHIVO: series_data.ts

export interface SeriesStat {
  history: { team_a: number; team_b: number };
  season: { team_a: number; team_b: number };
}

export const seriesStatsDatabase: Record<string, SeriesStat> = {

  // =================================================================
  // 🟢 SEMANA 11 (COMPLETED / RESULTADOS RECIENTES)
  // Fuente: Tabla "Serie temporada" (Imagen 10.47.40)
  // =================================================================
  "LEONES_vs_INGENIERO": {
    season:  { team_a: 0, team_b: 1 },
    history: { team_a: 0, team_b: 3 }
  },
  "PROFESOR_vs_ILLUMINATI": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 4, team_b: 1 }
  },
  "BAMBILIO_vs_CELTAS": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 1, team_b: 0 }
  },
  "CABALLO_vs_PANADERO": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 19, team_b: 3 }
  },
  "CARUPANO_vs_THE CHAMPIONS": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 2, team_b: 1 }
  },
  "TITANES_vs_PULPO": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 2, team_b: 2 }
  },

  // =================================================================
  // 🟡 SEMANA 12 (SCHEDULED / PRÓXIMOS ENFRENTAMIENTOS)
  // Fuente: Tabla "Serie histórica" y "Serie temporada" (Imagen 10.48.14)
  // Corrección: Se añade el resultado del primer enfrentamiento (Semana 1)
  // =================================================================
  "INGENIERO_vs_PULPO": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 9, team_b: 6 }
  },
  "BAMBILIO_vs_PROFESOR": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 3, team_b: 3 }
  },
  "ILLUMINATI_vs_CABALLO": {
    season:  { team_a: 0, team_b: 1 },
    history: { team_a: 3, team_b: 4 }
  },
  "CELTAS_vs_CARUPANO": {
    season:  { team_a: 0, team_b: 1 },
    history: { team_a: 1, team_b: 4 }
  },
  "PANADERO_vs_LEONES": {
    season:  { team_a: 0, team_b: 1 },
    history: { team_a: 1, team_b: 4 }
  },
  "THE CHAMPIONS_vs_TITANES": {
    season:  { team_a: 1, team_b: 0 },
    history: { team_a: 3, team_b: 2 }
  }
};
