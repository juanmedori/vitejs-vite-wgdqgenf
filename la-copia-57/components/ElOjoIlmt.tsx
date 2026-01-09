import React, { useEffect, useState } from 'react';
import { ref, onValue, set } from 'firebase/database';
import { db } from '../services/firebaseConfig';
import { InjuryReport } from '../types';
import { NBA_TEAMS_ILMT, STATUS_COLORS } from '../constants_ilmt';
import InjuryCard_ilmt from './InjuryCard_ilmt';
import { RefreshCw, Activity, Search, ShieldAlert } from 'lucide-react';

export const ElOjoIlmt = () => {
  const [reportes, setReportes] = useState<InjuryReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<InjuryReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [filterTeam, setFilterTeam] = useState('Todos los Equipos');

  // 1. Efecto para carga automática al entrar
  useEffect(() => {
    const reportesRef = ref(db, 'nba_intel/reports');
    
    const unsubscribe = onValue(reportesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista: InjuryReport[] = Array.isArray(data) ? data : Object.values(data);
        setReportes(lista);
        setFilteredReports(lista);
        setLoading(false);
      } else {
        handleUpdate();
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Lógica de Filtrado
  useEffect(() => {
    if (filterTeam === 'Todos los Equipos') {
      setFilteredReports(reportes);
    } else {
      setFilteredReports(reportes.filter(r => r.team === filterTeam));
    }
  }, [filterTeam, reportes]);

  // 3. Función de Actualización (Sensor Activo)
  const handleUpdate = async () => {
    if (updating) return;
    setUpdating(true);
    try {
      const { fetchInjuryReports } = await import('../services/geminiService_ilmt');
      const nuevosDatos = await fetchInjuryReports();

      if (nuevosDatos && nuevosDatos.length > 0) {
        setReportes(nuevosDatos);
        setFilteredReports(nuevosDatos);
        
        const reportsRef = ref(db, 'nba_intel/reports');
        await set(reportsRef, nuevosDatos);
      }
    } catch (error) {
      console.error("Error en el escaneo directo:", error);
    } finally {
      setUpdating(false);
      setLoading(false);
    }
  };

  const LegendItem = ({ label, code, colorKey }: { label: string, code: string, colorKey: string }) => {
    const colors = STATUS_COLORS[colorKey] || STATUS_COLORS.INFO;
    return (
      <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/5 shadow-inner">
        <div className={`w-2 h-2 rounded-full ${colors.bg.replace('/40', '').replace('/15', '').replace('/25', '')} shadow-[0_0_8px_currentColor] ${colors.text}`}></div>
        <span className="text-[10px] font-black uppercase tracking-tighter text-white/80">
          {label} <span className="text-white/30 mx-1">=</span> <span className={colors.text}>{code}</span>
        </span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <Activity size={48} className="text-red-600 mb-4" />
        <p className="text-white/40 text-xs font-black uppercase tracking-[0.3em]">Iniciando Enlace Orbital...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header de Control */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-black/40 p-6 rounded-3xl border border-white/5 backdrop-blur-md">
        <div className="flex flex-col text-center md:text-left">
          <h2 className="text-red-600 font-black italic tracking-tighter uppercase flex items-center text-2xl justify-center md:justify-start">
            <span className="mr-2 text-3xl drop-shadow-[0_0_12px_rgba(220,38,38,0.6)]">▲</span> EL OJO ILMT
          </h2>
          <span className="text-[8px] font-black text-red-900/60 tracking-[0.4em] uppercase mt-1 md:pl-8">Inteligencia de Campo en Tiempo Real</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-center md:justify-end">
          <div className="relative flex-1 md:flex-initial min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
            <select 
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
              className="bg-zinc-900 border border-white/10 text-white text-[11px] font-black uppercase py-2.5 pl-9 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/50 appearance-none w-full cursor-pointer hover:bg-zinc-800 transition-colors"
            >
              {NBA_TEAMS_ILMT.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <button 
            onClick={handleUpdate}
            disabled={updating}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${
              updating 
              ? 'bg-zinc-800 text-white/20 cursor-not-allowed' 
              : 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] active:scale-95'
            }`}
          >
            <RefreshCw size={14} className={updating ? 'animate-spin' : ''} />
            {updating ? 'Procesando...' : 'Sincronizar Inteligencia'}
          </button>
        </div>
      </div>

      {/* Leyenda de Inteligencia - REGLAS ESTRICTAS */}
      <div className="flex flex-wrap gap-3 justify-center md:justify-start px-2 py-1">
        <LegendItem label="FUERA" code="OUT" colorKey="OUT" />
        <LegendItem label="DIFICIL JUEGUE" code="DOUBTFUL" colorKey="DOUBTFUL" />
        <LegendItem label="EN DUDA" code="QUESTIONABLE" colorKey="QUESTIONABLE" />
        <LegendItem label="PROBABLE" code="PROBABLE" colorKey="PROBABLE" />
        <LegendItem label="TITULAR" code="AVAILABLE" colorKey="STARTS" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.length > 0 ? (
          filteredReports.map((report, idx) => (
            <InjuryCard_ilmt key={report.id || idx} report={report} />
          ))
        ) : (
          <div className="col-span-full py-24 text-center border-2 border-dashed border-white/5 rounded-3xl bg-black/10">
            <ShieldAlert size={48} className="mx-auto text-white/5 mb-4" />
            <p className="text-white/20 text-xs font-black uppercase tracking-[0.4em]">No hay transmisiones para este sector en la red orbital</p>
          </div>
        )}
      </div>

      <div className="mt-12 pt-8 border-t border-red-900/10 text-center">
        <p className="text-[9px] text-zinc-800 font-bold uppercase tracking-[0.6em]">
          Acceso Restringido • Terminal de Enlace Omega-9
        </p>
      </div>
    </div>
  );
};

export default ElOjoIlmt;