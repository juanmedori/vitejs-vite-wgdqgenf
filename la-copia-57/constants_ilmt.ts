import { InjuryStatus } from './types';

export const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  OUT: { bg: 'bg-red-950/40', text: 'text-red-500', border: 'border-red-900/50' },
  DOUBTFUL: { bg: 'bg-orange-950/40', text: 'text-orange-500', border: 'border-orange-900/50' },
  QUESTIONABLE: { bg: 'bg-yellow-950/40', text: 'text-yellow-500', border: 'border-yellow-900/50' },
  // OFF_INJ y PROBABLE - Verde Light (Suave)
  OFF_INJ: { bg: 'bg-lime-400/15', text: 'text-lime-400', border: 'border-lime-400/30' },
  PROBABLE: { bg: 'bg-lime-400/15', text: 'text-lime-400', border: 'border-lime-400/30' },
  // PLAYING ahora igual a STARTS (Verde Normal Intenso)
  PLAYING: { bg: 'bg-green-600/25', text: 'text-green-400', border: 'border-green-600/50' },
  INFO: { bg: 'bg-slate-900/40', text: 'text-slate-400', border: 'border-slate-800/50' },
  '2ndHalf': { bg: 'bg-purple-950/40', text: 'text-purple-400', border: 'border-purple-900/50' },
  // TITULAR - Verde Normal (Intenso)
  STARTS: { bg: 'bg-green-600/25', text: 'text-green-400', border: 'border-green-600/50' },
  // Herencias de color
  LR: { bg: 'bg-orange-950/40', text: 'text-orange-500', border: 'border-orange-900/50' },
  BN: { bg: 'bg-yellow-950/40', text: 'text-yellow-500', border: 'border-yellow-900/50' },
  RET: { bg: 'bg-green-600/25', text: 'text-green-400', border: 'border-green-600/50' },
  B: { bg: 'bg-red-950/40', text: 'text-red-500', border: 'border-red-900/50' }
};

export const STATUS_TRANSLATIONS: Record<string, string> = { 
  OUT: 'FUERA', 
  DOUBTFUL: 'DIFÍCIL JUEGUE', 
  QUESTIONABLE: 'EN DUDA', 
  PROBABLE: 'PROBABLE', 
  PLAYING: 'JUGANDO', 
  INFO: 'INFO', 
  RET: 'REGRESÓ AL JUEGO', 
  AR: 'DISP. PARA VOLVER', 
  LR: 'AL VESTUARIO', 
  QR: 'DUDA PARA VOLVER', 
  PR: 'PROBABLE VOLVER', 
  DR: 'DIFÍCIL VOLVER', 
  NOTE: 'NOTA', 
  '2ndHalf': 'INICIO 2DA MITAD', 
  STARTS: 'TITULAR',
  BN: 'AL BANQUILLO',
  B: 'RETIRADO',
  OFF_INJ: 'FUERA DEL INFORME'
};

export const DAY_TRANSLATIONS: Record<string, string> = { 
  'Monday': 'Lunes', 'Tuesday': 'Martes', 'Wednesday': 'Miércoles', 'Thursday': 'Jueves', 'Friday': 'Viernes', 'Saturday': 'Sábado', 'Sunday': 'Domingo', 
  'Mon': 'Lun', 'Tue': 'Mar', 'Wed': 'Mié', 'Thu': 'Jue', 'Fri': 'Vie', 'Sat': 'Sáb', 'Sun': 'Dom' 
};

export const NBA_TEAMS_ILMT = [ 
  "Todos los Equipos", "ATL", "BOS", "BKN", "CHA", "CHI", "CLE", "DAL", "DEN", "DET", "GSW", "HOU", "IND", "LAC", "LAL", "MEM", "MIA", "MIL", "MIN", "NOP", "NYK", "OKC", "ORL", "PHI", "PHX", "POR", "SAC", "SAS", "TOR", "UTA", "WAS" 
];