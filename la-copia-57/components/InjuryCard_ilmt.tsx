import React from 'react';
import { InjuryReport } from '../types';
import { STATUS_COLORS, STATUS_TRANSLATIONS } from '../constants_ilmt';
import { Clock, Activity, Calendar, Zap, ShieldAlert, User, Cpu, MessageSquare } from 'lucide-react';

interface InjuryCardProps {
  report: InjuryReport;
}

const InjuryCard_ilmt: React.FC<InjuryCardProps> = ({ report }) => {
  // FUNCIÓN CRÍTICA: Mapea el texto (inglés o español) al código de color correcto
  const getStatusKey = (statusStr: string) => {
    // 1. ¿Es una llave de color directa (OUT, PROBABLE...)?
    if (STATUS_COLORS[statusStr as any]) return statusStr;
    
    // 2. ¿Es una traducción de Firebase (FUERA, EN DUDA...)? 
    // Buscamos cuál llave en inglés produce esa traducción en español
    const entry = Object.entries(STATUS_TRANSLATIONS).find(([_, val]) => val === statusStr);
    return entry ? entry[0] : 'INFO';
  };

  const colorKey = getStatusKey(report.status);
  const colors = STATUS_COLORS[colorKey as any] || STATUS_COLORS.INFO;
  const statusLabel = STATUS_TRANSLATIONS[colorKey as any] || report.status;

  const CategoryIcon = () => {
    switch (report.category) {
      case 'REPORTE MÉDICO':
        return <Activity size={10} />;
      case 'REPORTE PERSONAL':
        return <User size={10} />;
      case 'REPORTE TÉCNICO':
        return <Cpu size={10} />;
      case 'NOTA DE COACH':
        return <MessageSquare size={10} />;
      default:
        return <ShieldAlert size={10} />;
    }
  };

  return (
    <div className={`relative group overflow-hidden rounded-2xl border transition-all duration-500 backdrop-blur-sm ${colors.bg} ${colors.border} ${colors.text} hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] ${report.isNew ? 'ring-2 ring-red-600/50' : ''}`}>
      
      {/* Classification Tag */}
      <div className="absolute top-0 right-0 z-10">
        <div className={`px-4 py-1.5 rounded-bl-xl text-[9px] font-black uppercase tracking-[0.15em] flex items-center gap-1.5 bg-black/20 border-l border-b ${colors.border} text-white/40 group-hover:text-white transition-colors`}>
          <CategoryIcon />
          {report.category}
        </div>
      </div>
      
      {/* Nuevo Badge */}
      {report.isNew && (
        <div className="absolute top-0 left-0 bg-red-600 text-white text-[9px] font-black px-4 py-1.5 rounded-br-xl shadow-lg uppercase tracking-[0.2em] z-20 flex items-center gap-1.5 animate-pulse">
          <Zap size={10} fill="currentColor" />
          NUEVO
        </div>
      )}

      {/* Main Content Container */}
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-5 pt-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-black text-white group-hover:translate-x-1 transition-transform leading-none tracking-tight mt-2 uppercase truncate">
              {report.playerName}
            </h3>
            <div className="flex items-center gap-2 mt-3">
              <span className={`bg-black/40 ${colors.text} text-[10px] font-black px-2.5 py-1 rounded border ${colors.border} uppercase tracking-widest`}>
                {report.team}
              </span>
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">
                {report.position}
              </span>
            </div>
          </div>
          <div className="text-right shrink-0 ml-4">
            <div className="flex items-center justify-end gap-1.5 text-white/20 text-[9px] font-black mb-2 uppercase tracking-tighter">
              <Clock size={11} />
              {report.timestamp}
            </div>
            <div className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-tighter transition-all duration-500 ${colors.border} ${colors.bg}`}>
              {statusLabel}
            </div>
          </div>
        </div>

        {/* Details Body */}
        <div className="relative z-10 py-4 border-y border-white/5 min-h-[4.5rem] flex items-center">
          <p className="text-slate-100 text-[14px] font-bold leading-relaxed italic">
            {report.details}
          </p>
        </div>

        {/* Matchup info */}
        {report.matchupInfo && (
          <div className={`flex items-center gap-2.5 mt-4 px-4 py-3 bg-black/20 rounded-xl border border-dashed ${colors.border} w-full transition-all`}>
            <Calendar size={14} className="opacity-60" />
            <span className="text-[12px] font-black uppercase tracking-[0.1em] italic opacity-80">
              MATCHUP: {report.matchupInfo}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InjuryCard_ilmt;