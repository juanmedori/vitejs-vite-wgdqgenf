

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
    Grid, Calendar, Swords, Target, BarChart2, Crown, Medal, 
    ArrowLeft, X, Sparkles, BrainCircuit,
    Zap, Ghost, Skull, Eye, Maximize2,
    Trophy, Flame, TrendingUp, AlertTriangle, Shield,
    TrendingDown, Minus, LogOut, Users, Loader2, Square,
    Gem, Star, Scale, ShieldAlert, Smile, Volume2, ChevronRight, Menu,
    History, BarChart3, SwordsIcon, Sparkle, Info, Image, Triangle, Search
} from 'lucide-react';
import { teamsData, awardsData } from './constants';
import { Team, Award } from './types';
import LeagueBadge from './components/LeagueBadge';
import CountUp from './components/CountUp';
import { ElOjoIlmt } from './ElOjoIlmt';
import { judgePlayerPerformance, getMatchupPrediction, getMatchupRecap, generateSpeech } from './services/gemini';
import { fantasyPlayerDB } from './basededatos/fantasyplayerdb';
import { season_stats } from './basededatos/season_stats';
import { standings2026 } from './basededatos/standings2026';
import { eficienciajor } from './basededatos/eficienciajor';
import { versus } from './basededatos/versus';
import { seriesStatsDatabase } from './basededatos/series_data';
import { draftpicks } from './basededatos/draftpicks';
import { weeklyRecords } from './basededatos/records_weekly';
import { seasonRecords } from './basededatos/records_season';
import { playoffods } from './basededatos/playoffods';
import { rachadelrank } from './basededatos/rachadelrank';

// Nuevas Importaciones de Datos para Lógica de Premios
import { streaksdata } from './basededatos/streaksdata';
import { matchupsdata } from './basededatos/matchupdata';

// Awards Data Imports
import { pistonstwothousandfour } from './basededatos/awards/premios/2004pistons';
import { dwade as dwadeData } from './basededatos/awards/premios/dwade';
import { El_buitre_oro } from './basededatos/awards/premios/elbuitreoro';
import { El_buitre_plata } from './basededatos/awards/premios/elbuitreplata';
import { elrompechasbop } from './basededatos/awards/premios/elromperachasbop';
import { Final_de_fotografia } from './basededatos/awards/premios/finaldefotografia';
import { Sangre_Fria as sangreFriaData } from './basededatos/awards/premios/sangrefria';
import { La_Antorcha_de_popovich } from './basededatos/awards/premios/laantorchadepopovich';
import { LA_GRAN_MURALLA } from './basededatos/awards/premios/lagranmuralla';
import { Magic as magicData } from './basededatos/awards/premios/magic';
import { Piers as piersData } from './basededatos/awards/premios/piers';
import { Pip as pipData } from './basededatos/awards/premios/pip';
import { pulmondeacero } from './basededatos/awards/premios/pulmondeacero';
import { reydelacolina } from './basededatos/awards/premios/reydelacolina';
import { Sobre_la_chicharra } from './basededatos/awards/premios/sobrelachicharra';
import { The_dream as theDreamData } from './basededatos/awards/premios/thedream';
import { The_Big_fundamental as theBigFundamentalData } from './basededatos/awards/premios/thebigfundamental';
import { dirty_dirk as dirtyData } from './basededatos/awards/premios/dirtydirk';
import { The_Sky_hook as theSkyHookData } from './basededatos/awards/premios/theskyhook';
import { larryLegendData } from './basededatos/awards/premios/larrylegend';
import { superman as supermanData } from './basededatos/awards/premios/superman';
import { rebelion as rebelionData } from './basededatos/awards/premios/rebelion';
import { abusadorytirano } from './basededatos/awards/premios/abusadorytirano';

// New Awards Logic Imports
import { _23_como_mike as mikeData } from './basededatos/awards/premios/23comomike';
import { alineacion_cosmica as cosmicaData } from './basededatos/awards/premios/alineacioncosmica';
import { amenazatriple as amenazaData } from './basededatos/awards/premios/amenzatriple';
import { El_Francotirador as francoData } from './basededatos/awards/premios/francotirador';
import { Mamba_Mentality as mambaData } from './basededatos/awards/premios/mambamentality';
import { The_Answer as answerData } from './basededatos/awards/premios/theanswer';
import { The_Big_Dipper as dipperData } from './basededatos/awards/premios/thebigdipper';

// Muro de la vergüenza Data Imports
import { Arrepentimiento_de_banquillo as benchRegretData } from './basededatos/awards/elmurodelaverguenza/arrepentimientodebanquillo';
import { Elalbanil as albanilData } from './basededatos/awards/elmurodelaverguenza/elalbanil';
import { eltropezonycaidalibre as rachaData } from './basededatos/awards/elmurodelaverguenza/eltropezoncaidalibre';
import { Fiesta_de_silbatos as silbatosData } from './basededatos/awards/elmurodelaverguenza/fiestadesilbatos';
import { Linea_de_cardio as cardioData } from './basededatos/awards/elmurodelaverguenza/lineadecardio';
import { El_saco_de_boxeo as sacoBoxeoData } from './basededatos/awards/elmurodelaverguenza/sacodeboxeo';
import { caidadelpedestal as pedestalData } from './basededatos/awards/elmurodelaverguenza/caidadelpedestal';
import { El_titanic as titanicData } from './basededatos/awards/elmurodelaverguenza/eltitanic';
import { Falso_profeta as profetaData } from './basededatos/awards/elmurodelaverguenza/falsoprofeta';
import { La_maldicion_del_traspaso as maldicionData } from './basededatos/awards/elmurodelaverguenza/lamaldiciondeltraspaso';
import { Manos_de_mantequilla as butterfingersData } from './basededatos/awards/elmurodelaverguenza/manosdemantequilla';

// --- HELPERS ---
const normalizeDisplay = (name: string): string => {
    if (!name) return "";
    const lower = name.toLowerCase();
    if (lower.includes('illuminati')) return 'Illuminati';
    if (lower.includes('titanes')) return 'Titanes';
    if (lower.includes('bambilio')) return 'Bambilio';
    if (lower.includes('panadero')) return 'Panadero';
    if (lower.includes('caballo')) return 'Caballo';
    if (lower.includes('carupano')) return 'Carupano';
    if (lower.includes('profesor')) return 'Profesor';
    if (lower.includes('leones')) return 'Leones';
    if (lower.includes('celtas')) return 'Celtas';
    if (lower.includes('champions')) return 'The Champions';
    if (lower.includes('pulpo')) return 'Pulpo';
    if (lower.includes('ingeniero')) return 'Ingeniero';
    return name;
};

// --- HELPER: Cross Reference Opponent ---
const getOpponentCrossReference = (teamName: string, weekOrMatchup: any) => {
    if (!weekOrMatchup) return null;
    const weekNum = Number(weekOrMatchup);
    const matchupRecord = matchupsdata[0].official_results.find(res => res.matchup === weekNum);
    if (matchupRecord) {
        const game = matchupRecord.games.find(g => 
            normalizeDisplay(g.winner) === normalizeDisplay(teamName) || 
            normalizeDisplay(g.loser) === normalizeDisplay(teamName)
        );
        if (game) {
            return normalizeDisplay(game.winner) === normalizeDisplay(teamName) ? game.loser : game.winner;
        }
    }
    return null;
};

const TEAM_ABBR: Record<string, string> = {
    "Ingeniero": "NENO",
    "Profesor": "DK41",
    "Illuminati": "ILMT",
    "Caballo": "CCS",
    "Pulpo": "RIC",
    "Leones": "LEOX",
    "The Champions": "BENA",
    "Bambilio": "BAM",
    "Titanes": "TIT",
    "Carupano": "REYE",
    "Celtas": "C",
    "Panadero": "LAYA"
};

const parseDateValue = (dateStr: string) => {
    if (!dateStr || !dateStr.includes('/')) return 0;
    const [d, m] = dateStr.split('/').map(Number);
    return m * 100 + d;
};

const formatParenthesesFPTS = (str: string) => {
  if (!str) return "";
  return str.replace(/\((\d+\.?\d*)\)/g, (match, val) => `(${Number(val).toFixed(1)} FPTS)`);
};

const formatDateFriendly = (dateStr: string) => {
    if (!dateStr || !dateStr.includes('/')) return dateStr;
    const [d, m] = dateStr.split('/').map(Number);
    const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    return `${d} de ${months[m - 1]}`;
};

// --- ORDEN 1 & 4: GALA SEMANAL NEXT-GEN ---

const AwardGalaView = ({ onClose }: { onClose: () => void }) => {
    const targetWeek = 11; // ORDEN 2: Inteligencia Temporal (Semana Pasada)
    const galaAwards: { award: Award, team: string, detail: React.ReactNode, type: 'gold'|'silver'|'bronze'|'shame', color: string }[] = [];

    const getTeamColor = (name: string) => teamsData.find(t => normalizeDisplay(t.name) === normalizeDisplay(name))?.color || "#fff";

    // LÓGICA DE ESCANEO SEMANA 11 (ORDEN 2)
    
    const larryW11 = larryLegendData[0].find(l => l.week === targetWeek);
    if (larryW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 32)!,
            team: larryW11.team,
            type: 'gold',
            color: getTeamColor(larryW11.team),
            detail: `Líder de artillería absoluto con un puntaje de ${Number(larryW11.score).toFixed(1)} FPTS.`
        });
    }

    const supermanW11 = supermanData[0].weekly_rebound_analysis.find(s => s.week === targetWeek);
    if (supermanW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 30)!,
            team: supermanW11.team,
            type: 'gold',
            color: getTeamColor(supermanW11.team),
            detail: <>
                Dominio total del juego aéreo con {supermanW11.total_rebounds} REB. 
                <span className="block mt-2 opacity-60 text-sm">Héroes: {supermanW11.top_players.map(p => `${p.name} (${p.rebounds})`).join(', ')}</span>
            </>
        });
    }

    const magicW11 = magicData[0].find(m => m.week === targetWeek);
    if (magicW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 40)!,
            team: magicW11.team,
            type: 'gold',
            color: getTeamColor(magicW11.team),
            detail: `Visión periférica acumulando ${magicW11.total_assists} asistencias durante el enfrentamiento.`
        });
    }

    const skyW11 = theSkyHookData[0].find(s => s.week === targetWeek);
    if (skyW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 38)!,
            team: skyW11.team,
            type: 'gold',
            color: getTeamColor(skyW11.team),
            detail: `Potencia anotadora de puntos reales NBA con ${skyW11.total_real_points} unidades.`
        });
    }

    const pulmonW11 = pulmondeacero[0].find(p => p.week === targetWeek);
    const topPulmon = pulmonW11?.stats.find(s => s.rank === 1);
    if (topPulmon) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 13)!,
            team: topPulmon.team,
            type: 'gold',
            color: getTeamColor(topPulmon.team),
            detail: `Resistencia inalcanzable con un despliegue de ${topPulmon.minutes} minutos en cancha.`
        });
    }

    const fundamentalW11 = theBigFundamentalData[0].find(f => f.week === targetWeek);
    if (fundamentalW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 33)!,
            team: fundamentalW11.team,
            type: 'gold',
            color: getTeamColor(fundamentalW11.team),
            detail: `Control absoluto de posesión con solo ${fundamentalW11.turnovers} pérdidas en la victoria.`
        });
    }

    const buitrePlataW11 = El_buitre_plata[0].filter(b => b.matchup === targetWeek);
    buitrePlataW11.forEach(b => {
        galaAwards.push({
            award: awardsData.find(a => a.id === 19)!,
            team: b.team,
            type: 'silver',
            color: getTeamColor(b.team),
            detail: `Ojo clínico en Waivers: ${b.player} consiguió Doble-Doble (${b.stats_summary}).`
        });
    });

    const albanilW11 = albanilData[0].find(a => a.week === targetWeek);
    if (albanilW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 50)!,
            team: albanilW11.team,
            type: 'shame',
            color: getTeamColor(albanilW11.team),
            detail: `Construcción de madera: Puntuación más baja con ${albanilW11.score.toFixed(1)} FPTS.`
        });
    }

    const boxeoW11 = sacoBoxeoData[0].find(s => s.week === targetWeek);
    if (boxeoW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 55)!,
            team: boxeoW11.victim,
            type: 'shame',
            color: getTeamColor(boxeoW11.victim),
            detail: `Recibió la paliza semanal con un diferencial de ${Math.abs(boxeoW11.differential).toFixed(1)} FPTS DE DIF.`
        });
    }

    const manosW11 = butterfingersData[0].find(m => m.week === targetWeek);
    if (manosW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 59)!,
            team: manosW11.team,
            type: 'shame',
            color: getTeamColor(manosW11.team),
            detail: `Incapacidad para retener el balón: ${manosW11.turnovers} pérdidas acumuladas.`
        });
    }

    const silbatosW11 = silbatosData[0].find(s => s.week === targetWeek);
    if (silbatosW11) {
        galaAwards.push({
            award: awardsData.find(a => a.id === 62)!,
            team: silbatosW11.team,
            type: 'shame',
            color: getTeamColor(silbatosW11.team),
            detail: `Agresividad penalizada: ${silbatosW11.total_fouls} faltas personales cometidas.`
        });
    }

    const cardioW11 = cardioData[0].filter(c => c.matchup === targetWeek);
    cardioW11.forEach(c => {
        galaAwards.push({
            award: awardsData.find(a => a.id === 61)!,
            team: c.team,
            type: 'shame',
            color: getTeamColor(c.team),
            detail: `Solo salió a trotar: ${c.player} registró ${c.fpts} FPTS en ${c.minutes} minutos.`
        });
    });

    return (
        <div className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto custom-scrollbar animate-fade-in">
            <button 
                onClick={onClose}
                className="fixed top-8 right-8 z-[110] bg-white/5 hover:bg-white/10 p-3 rounded-full border border-white/10 text-white transition-all active:scale-90"
            >
                <X size={32} />
            </button>

            <header className="max-w-6xl mx-auto pt-24 pb-32 px-6 text-center">
                <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Resultados de la Jornada Anterior</span>
                </div>
                <h1 className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter text-white leading-none">
                    Gala <br/> <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-500 to-amber-900">Semana {targetWeek}</span>
                </h1>
                <div className="h-1 w-24 bg-amber-500 mx-auto mt-12 rounded-full"></div>
            </header>

            <div className="max-w-7xl mx-auto px-6 space-y-64 pb-64">
                {galaAwards.map((item, idx) => {
                    const isReverse = idx % 2 !== 0;
                    const isShame = item.type === 'shame';
                    
                    return (
                        <section key={idx} className={`flex flex-col md:flex-row items-center gap-16 md:gap-32 ${isReverse ? 'md:flex-row-reverse' : ''}`}>
                            {/* Imagen Impactante */}
                            <div className="w-full md:w-1/2 flex justify-center">
                                <div className="relative group">
                                    <div className={`absolute inset-0 blur-[120px] opacity-20 rounded-full transition-all duration-1000 group-hover:opacity-40 ${isShame ? 'bg-red-600' : 'bg-amber-400'}`}></div>
                                    <img 
                                        src={item.award.img} 
                                        alt={item.award.name} 
                                        className="w-64 h-64 md:w-[500px] md:h-[500px] object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-transform duration-700 group-hover:scale-105" 
                                    />
                                </div>
                            </div>

                            {/* Narrativa Técnica */}
                            <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
                                <div className="space-y-2">
                                    <h4 className={`text-sm font-black uppercase tracking-[0.4em] ${isShame ? 'text-red-500/60' : 'text-amber-500/60'}`}>
                                        {item.award.name}
                                    </h4>
                                    <h2 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-none" style={{ color: item.color }}>
                                        {item.team}
                                    </h2>
                                </div>
                                <div className="space-y-6">
                                    <p className="text-xl md:text-3xl text-slate-300 font-bold leading-tight italic">
                                        "{item.detail}"
                                    </p>
                                    <div className="pt-4 flex items-center justify-center md:justify-start gap-4">
                                        <div className={`w-3 h-3 rounded-full animate-pulse ${isShame ? 'bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.8)]' : 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]'}`}></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Logro Verificado Jornada {targetWeek}</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>

            <footer className="py-32 bg-black border-t border-white/5 text-center">
                <Sparkle size={48} className="mx-auto text-amber-500/20 mb-12" />
                <button 
                    onClick={onClose}
                    className="px-12 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white font-black uppercase tracking-[0.3em] text-sm transition-all active:scale-95"
                >
                    Cerrar Gala
                </button>
            </footer>
        </div>
    );
};

// --- SUB-COMPONENTS CONTINUED ---

const HistoricalMedal: React.FC<{ award: Award, details: React.ReactNode, index: number, total: number }> = ({ award, details, index, total }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0, arrowLeft: 0, renderAbove: true });
    const anchorRef = useRef<HTMLDivElement>(null);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const isShame = award.id >= 50;

    const updateCoords = () => {
        if (anchorRef.current) {
            const rect = anchorRef.current.getBoundingClientRect();
            const tooltipWidth = isMobile ? Math.min(window.innerWidth - 32, 256) : 224; 
            const gap = 12;
            const padding = 16;
            const viewportWidth = window.innerWidth;

            const iconCenter = rect.left + rect.width / 2;
            let actualLeft = iconCenter - tooltipWidth / 2;
            if (actualLeft < padding) actualLeft = padding;
            if (actualLeft + tooltipWidth > viewportWidth - padding) {
                actualLeft = viewportWidth - padding - tooltipWidth;
            }

            const arrowLeft = iconCenter - actualLeft;
            const spaceBelow = window.innerHeight - rect.bottom;
            const shouldRenderAbove = isMobile ? (spaceBelow < 250) : (spaceBelow < 220);

            const top = shouldRenderAbove ? rect.top - gap : rect.bottom + gap;
            setCoords({ top, left: actualLeft, arrowLeft, renderAbove: shouldRenderAbove });
        }
    };

    const handleEnter = () => {
        updateCoords();
        setShowTooltip(true);
    };

    const handleLeave = () => {
        setShowTooltip(false);
    };

    const handleClick = (e: React.MouseEvent) => {
        if (isMobile) {
            e.stopPropagation();
            if (!showTooltip) updateCoords();
            setShowTooltip(!showTooltip);
        }
    };

    useEffect(() => {
        if (showTooltip) {
            const handleUpdate = () => updateCoords();
            window.addEventListener('scroll', handleUpdate, true);
            window.addEventListener('resize', handleUpdate);
            return () => {
                window.removeEventListener('scroll', handleUpdate, true);
                window.removeEventListener('resize', handleUpdate);
            };
        }
    }, [showTooltip]);

    return (
        <div 
            ref={anchorRef}
            className="relative"
            onMouseEnter={!isMobile ? handleEnter : undefined}
            onMouseLeave={!isMobile ? handleLeave : undefined}
            onClick={handleClick}
        >
            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl border transition-all duration-300 ease-out hover:scale-125 hover:z-20 shadow-xl backdrop-blur-sm active:scale-95 cursor-help p-2 flex items-center justify-center 
                ${isShame 
                    ? 'bg-red-900/30 border-red-500/50 hover:bg-red-900/50 hover:border-red-500 hover:shadow-red-500/20' 
                    : 'bg-slate-900/50 border-white/10 hover:border-indigo-500/50 hover:shadow-indigo-500/20'
                }`}
        >
                <img src={award.img} alt={award.name} className={`w-full h-full object-contain ${isShame ? 'drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]' : 'drop-shadow-[0_0_8px_rgba(79,70,229,0.4)]'}`} />
            </div>

            {showTooltip && createPortal(
                <>
                    {isMobile && <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-[9999]" onClick={() => setShowTooltip(false)} />}
                    <div 
                        className="fixed z-[10000] animate-fade-in pointer-events-none"
                        style={{ 
                            top: coords.top, 
                            left: coords.left,
                            transform: coords.renderAbove ? 'translateY(-100%)' : 'none' 
                        }}
                    >
                        <div className={`w-56 bg-[#0f172a] border p-3 rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] ${isShame ? 'border-red-500/40' : 'border-indigo-500/40'}`}>
                            <div className="relative">
                                <div className="flex justify-between items-center border-b border-white/10 pb-1 mb-1.5">
                                     <p className={`font-black uppercase text-[10px] tracking-widest ${isShame ? 'text-red-400' : 'text-indigo-400'}`}>{award.name}</p>
                                     {isMobile && <X size={10} className="text-slate-500"/>}
                                </div>
                                <div className="text-[9px] text-slate-300 space-y-1 font-mono leading-relaxed">
                                    {details}
                                </div>
                                
                                <div 
                                    className={`absolute w-3 h-3 bg-[#0f172a] border rotate-45 z-[-1]
                                        ${coords.renderAbove 
                                            ? '-bottom-[18px] border-r border-b' 
                                            : '-top-[18px] border-l border-t'
                                        }
                                        ${isShame ? 'border-red-500/40' : 'border-indigo-500/40'}
                                    `}
                                    style={{
                                        left: coords.arrowLeft, 
                                        transform: 'translateX(-50%) rotate(45deg)'
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </>,
                document.body
            )}
        </div>
    );
};

const Header = ({ className = "", onOpenRosters, onOpenGala }: { className?: string, onOpenRosters: () => void, onOpenGala: () => void }) => (
  <div className={`sticky top-0 z-40 w-full bg-[#020617]/95 backdrop-blur-xl border-b border-white/5 pt-safe-top ${className}`}>
    <div className="flex flex-row justify-between items-center px-4 py-3 md:px-8">
      <div className="flex items-center space-x-3 md:hidden">
        <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 blur-md opacity-40"></div>
            <img src="https://i.postimg.cc/9QYFYG35/El_logo_the_Fab_twelve.png" alt="League Logo" className="relative w-8 h-8 object-contain z-10" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-black italic tracking-tighter text-white uppercase leading-none mb-1">Fab Twelve</h1>
          <div className="w-full bg-indigo-950/30 rounded border border-indigo-500/20 flex justify-center py-0.5">
            <span className="text-[8px] text-indigo-400 font-bold tracking-[0.3em] uppercase">FANTASY</span>
          </div>
        </div>
      </div>
      <div className="hidden md:flex flex-col">
          <span className="text-xl font-black italic text-white uppercase tracking-tighter">Dashboard Principal</span>
          <span className="text-xs text-slate-500 font-mono uppercase">Temporada 2025-2026</span>
      </div>
      <div className="flex items-center space-x-3">
         {/* ORDEN 1: Renombrar Botón Superior */}
         <button onClick={onOpenGala} className="flex items-center space-x-2 bg-black hover:bg-slate-900 text-amber-400 px-3 py-1.5 rounded-lg border border-amber-500/30 transition-all active:scale-95 shadow-[0_0_15px_rgba(245,158,11,0.15)] group">
            <Trophy size={14} className="group-hover:rotate-12 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-wider">GALA SEMANAL</span>
         </button>
         <button onClick={onOpenRosters} className="hidden md:flex items-center space-x-2 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 px-3 py-1.5 rounded-lg border border-indigo-500/30 transition-all active:scale-95">
            <Users size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Rosters</span>
         </button>
         <button onClick={onOpenRosters} className="md:hidden flex items-center justify-center w-10 h-10 -mr-2 text-indigo-300 active:scale-95">
            <Users size={20} />
         </button>
      </div>
    </div>
    <NewsTicker />
  </div>
);

const NewsTicker = () => {
    const weeklyData = weeklyRecords[0].weekly_awards[0];
    const seasonData = seasonRecords[0].team_stats;

    const dynamicNews = [
        { text: `MEJOR EQUIPO SEMANA: ${normalizeDisplay(weeklyData.best_team.team)} (${weeklyData.best_team.value} FPTS)`, icon: Trophy, color: "text-yellow-400" },
        { text: `MVP SEMANAL: ${weeklyData.best_player_week.player} (${normalizeDisplay(weeklyData.best_player_week.team)}) - ${weeklyData.best_player_week.value} FPTS`, icon: Search, color: "text-indigo-400" },
        { text: `RÉCORD TEMPORADA: ${normalizeDisplay(seasonData.highest_total_score.team)} (${seasonData.highest_total_score.value} PTS TOTALES)`, icon: Crown, color: "text-amber-400" },
        { text: `MAYOR PALIZA: ${normalizeDisplay(weeklyData.biggest_blowout.winner.team)} vs ${normalizeDisplay(weeklyData.biggest_blowout.loser.team)} (+${weeklyData.biggest_blowout.winner.margin})`, icon: Swords, color: "text-emerald-400" },
        { text: `MEJOR DIFERENCIAL (PF-PC): ${normalizeDisplay(seasonData.best_differential.team)} (${seasonData.best_differential.value})`, icon: TrendingUp, color: "text-blue-400" },
        { text: `PEOR EQUIPO SEMANA: ${normalizeDisplay(weeklyData.worst_team.team)} (${weeklyData.worst_team.value} FPTS)`, icon: Skull, color: "text-red-400" }
    ];

    const newsItems = [...dynamicNews, ...dynamicNews];

    return (
        <div className="bg-black/40 border-b border-white/5 h-6 flex items-center overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#020617] to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#020617] to-transparent z-10"></div>
            <div className="flex animate-marquee whitespace-nowrap">
                {newsItems.map((item, idx) => {
                   const Icon = item.icon;
                   return (
                       <div key={idx} className="flex items-center mx-4">
                           <Icon size={10} className={`mr-1.5 ${item.color}`} />
                           <span className="font-sans text-[10px] uppercase tracking-wide text-slate-400">{item.text}</span>
                       </div>
                   );
               })}
            </div>
        </div>
    );
};

const NAV_ITEMS = [
    { id: 'standings', icon: Grid, label: 'Rank' },
    { id: 'matchups', icon: Swords, label: 'Vs' },
    { id: 'jornadas', icon: Calendar, label: 'Stats' },
    { id: 'fantasy', icon: Target, label: 'Plyrs' },
    { id: 'real', icon: BarChart2, label: 'NBA' },
    { id: 'records', icon: Crown, label: 'Recs' },
    { id: 'premios', icon: Medal, label: 'Award' },
    { id: 'ilmt', icon: Triangle, label: 'EL OJO ILMT' }
];

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
    return (
        <div className="md:hidden fixed bottom-0 left-0 w-full z-50">
            <div className="absolute bottom-full left-0 w-full h-8 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none"></div>
            <div className="bg-[#0f172a]/95 backdrop-blur-2xl border-t border-white/10 flex justify-between items-center px-2 pb-safe-bottom overflow-x-auto no-scrollbar shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                {NAV_ITEMS.map((item) => {
                    const isActive = activeTab === item.id;
                    const Icon = item.icon;
                    return (
                        <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center justify-center min-w-[3.5rem] py-2 transition-all duration-200 group`}>
                            <div className={`relative p-1.5 rounded-xl mb-0.5 transition-all duration-300 ${isActive ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 group-hover:text-slate-300'}`}>
                                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                {isActive && <div className="absolute inset-0 bg-indigo-400/20 blur-lg rounded-full"></div>}
                            </div>
                            <span className={`text-[8px] font-bold uppercase tracking-wider transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-600'}`}>{item.label}</span>
                        </button>
                    )
                })}
            </div>
        </div>
    );
};

const Sidebar = ({ activeTab, setActiveTab, onLogout }: { activeTab: string, setActiveTab: (t: string) => void, onLogout: () => void }) => {
    return (
        <aside className="hidden md:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-[#020617]/95 backdrop-blur-xl border-r border-white/5 z-50 pt-6 pb-6 shadow-2xl">
            <div className="px-6 flex items-center space-x-3 mb-10">
               <div className="relative shrink-0">
                    <div className="absolute inset-0 bg-indigo-500 blur-md opacity-40"></div>
                    <img src="https://i.postimg.cc/9QYFYG35/El_logo_the_Fab_twelve.png" alt="League Logo" className="relative w-12 h-12 object-contain z-10" />
                </div>
                <div className="flex-1">
                     <h1 className="text-xl font-black italic tracking-tighter text-white uppercase leading-none mb-1">Fab Twelve</h1>
                     <div className="w-full bg-indigo-950/30 rounded border border-indigo-500/20 flex justify-center py-0.5">
                        <span className="text-[10px] text-indigo-400 font-bold tracking-[0.15em] uppercase">FANTASY LEAGUE</span>
                     </div>
                </div>
            </div>
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
               {NAV_ITEMS.map((item) => {
                   const isActive = activeTab === item.id;
                   const Icon = item.icon;
                   return (
                       <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                           <Icon size={20} className={`mr-3 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`} strokeWidth={isActive ? 2.5 : 2} />
                           <span className="text-xs font-bold uppercase tracking-widest">
                                {item.id === 'matchups' ? 'Matchups' : item.id === 'fantasy' ? 'Fantasy' : item.id === 'records' ? 'Records' : item.id === 'premios' ? 'Awards' : item.id === 'ilmt' ? 'EL OJO ILMT' : item.label}
                           </span>
                           {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
                       </button>
                   );
               })}
            </nav>
            <div className="px-6 pt-6 border-t border-white/5 mt-auto">
                <button onClick={onLogout} className="flex items-center space-x-2 text-slate-600 hover:text-slate-400 transition-colors cursor-pointer w-full text-left">
                    <LogOut size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Cerrar Sesión</span>
                </button>
                <div className="text-[9px] text-slate-700 font-mono mt-4">&copy; 2025 Fab Twelve</div>
            </div>
        </aside>
    );
};

const ModalWrapper = ({ children, onClose }: { children?: React.ReactNode, onClose: () => void }) => (
    <div className="fixed inset-0 z-[100] bg-[#020617] md:bg-black/90 md:backdrop-blur-xl flex items-center justify-center animate-fade-in p-0 md:p-8 overflow-hidden">
        <div className="w-full h-full md:w-[90%] md:max-w-6xl md:h-[90vh] bg-[#020617] md:rounded-3xl md:border md:border-white/10 md:shadow-[0_0_100px_rgba(0,0,0,0.5)] md:overflow-hidden relative flex flex-col md:animate-zoom-in" onClick={(e) => e.stopPropagation()}>
             {children}
        </div>
    </div>
);

const RosterModal = ({ onClose }: { onClose: () => void }) => {
    const [selectedTeamIdx, setSelectedTeamIdx] = useState(0);
    const teams = fantasyPlayerDB.teams;
    const activeTeam = teams[selectedTeamIdx];
    return (
        <ModalWrapper onClose={onClose}>
            <div className="relative px-4 pt-safe-top py-4 flex items-center justify-between border-b border-white/5 bg-slate-950/90 backdrop-blur-md z-20 shrink-0">
                 <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 active:scale-95 transition-all"><ArrowLeft size={20} /></button>
                 <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center"><Users className="mr-2 text-indigo-500" size={16}/> Rosters</h2>
                 <div className="w-9"></div>
            </div>
            <div className="flex flex-col md:flex-row h-full overflow-hidden">
                <div className="w-full md:w-64 bg-[#0b1120] border-b md:border-b-0 md:border-r border-white/5 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto no-scrollbar shrink-0">
                    {teams.map((team, idx) => {
                        const isSelected = selectedTeamIdx === idx;
                        return (
                            <button key={idx} onClick={() => setSelectedTeamIdx(idx)} className={`flex items-center px-4 py-3 md:py-4 md:px-6 min-w-[140px] md:min-w-0 md:w-full border-r md:border-r-0 md:border-b border-white/5 transition-all relative ${isSelected ? 'bg-indigo-600/10 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
                                {isSelected && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 md:hidden"></div>}
                                <div className={`w-1 h-8 mr-3 rounded-full hidden md:block ${isSelected ? 'bg-indigo-500' : 'bg-transparent'}`}></div>
                                <div className="text-left w-full">
                                    <div className={`text-xs md:text-sm font-black uppercase truncate ${isSelected ? 'text-white' : 'text-slate-500'}`}>{normalizeDisplay(team.team_name)}</div>
                                    <div className="text-[9px] font-mono text-slate-600 uppercase truncate hidden md:block">GM: {team.owner}</div>
                                </div>
                            </button>
                        )
                    })}
                </div>
                <div className="flex-1 bg-[#020617] flex flex-col h-full overflow-hidden">
                    <div className="p-4 md:p-6 border-b border-white/5 bg-gradient-to-r from-slate-900 to-transparent shrink-0">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-1">{normalizeDisplay(activeTeam.team_name)}</h3>
                                <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest flex items-center"><Crown size={12} className="mr-1"/> Owner: {activeTeam.owner}</p>
                            </div>
                            <div className="text-right">
                                <span className="text-[9px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-1 rounded">{activeTeam.players.length} Players</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar p-2 md:p-6">
                        <table className="min-w-full text-left border-collapse">
                            <thead>
                                <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-white/10">
                                    <th className="py-3 px-2 whitespace-nowrap">Jugador</th>
                                    <th className="py-3 px-2 text-right text-indigo-400 whitespace-nowrap">TOT (FPTS)</th>
                                    <th className="py-3 px-2 text-right whitespace-nowrap">AVG</th>
                                    <th className="py-3 px-2 text-right text-orange-400 whitespace-nowrap">PTS</th>
                                    <th className="py-3 px-2 text-right text-blue-400 whitespace-nowrap">REB</th>
                                    <th className="py-3 px-2 text-right text-emerald-400 whitespace-nowrap">AST</th>
                                    <th className="py-3 px-2 text-right text-purple-400 whitespace-nowrap">STL</th>
                                    <th className="py-3 px-2 text-right text-rose-400 whitespace-nowrap">BLK</th>
                                    <th className="py-3 px-2 text-right text-slate-400 whitespace-nowrap">TO</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs font-mono text-slate-300 divide-y divide-white/5">
                                {activeTeam.players.sort((a,b) => b.tot - a.tot).map((player, pIdx) => (
                                    <tr key={pIdx} className="hover:bg-white/5 transition-colors">
                                        <td className="py-3 px-2 font-sans font-bold text-white whitespace-nowrap">{player.name}</td>
                                        <td className="py-3 px-2 text-right font-black text-indigo-300">{player.tot.toFixed(1)}</td>
                                        <td className="py-3 px-2 text-right">{player.avg.toFixed(1)}</td>
                                        <td className="py-3 px-2 text-right text-orange-200">{player.pts}</td>
                                        <td className="py-3 px-2 text-right text-blue-200">{player.reb}</td>
                                        <td className="py-3 px-2 text-right text-emerald-200">{player.ast}</td>
                                        <td className="py-3 px-2 text-right text-purple-200">{player.stl}</td>
                                        <td className="py-3 px-2 text-right text-rose-200">{player.blk}</td>
                                        <td className="py-3 px-2 text-right text-slate-500">{player.to}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </ModalWrapper>
    );
};

const TeamProfileView = ({ team, onClose }: { team: Team, onClose: () => void }) => {
    const teamName = team.name;
    const historicalAwards: { awardId: number, details: React.ReactNode }[] = [];

    // Lógica para encontrar la racha dinámica
    const currentStreakData = rachadelrank.find(r => normalizeDisplay(r.team) === normalizeDisplay(team.name));
    const displayStreak = currentStreakData ? currentStreakData.streak : team.streak;

    pistonstwothousandfour[0].forEach(reg => {
        if (normalizeDisplay(reg.winner.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 5, details: <>
                <p>Obtenido en Semana {reg.week}</p>
                <p>Venciendo al líder: {normalizeDisplay(reg.defeated_leader.team)}</p>
                <p>Marcador: {Number(reg.winner.score).toFixed(1)} FPTS - {Number(reg.defeated_leader.score).toFixed(1)} FPTS</p>
                <p>Posición: Rank #{reg.winner.rank}</p>
            </> });
        }
    });

    dwadeData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 34, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Bloqueos: {reg.blocks}</p>
                <p>Semana: {reg.week} - Fecha: {reg.date}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    El_buitre_oro[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 20, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Estadísticas: {reg.stats_full}</p>
                <p>Matchup: {reg.matchup} - Día: {reg.day}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    El_buitre_plata[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            const rivalName = getOpponentCrossReference(reg.team, reg.matchup) || "N/A";
            historicalAwards.push({ awardId: 19, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Estadísticas: {reg.stats_summary}</p>
                <p>Matchup: {reg.matchup} - Día: {reg.day}</p>
                <p>Rival: {normalizeDisplay(rivalName)}</p>
            </> });
        }
    });

    elrompechasbop[0].forEach(reg => {
        if (normalizeDisplay(reg.winner) === normalizeDisplay(teamName)) {
            let id = 42;
            if (reg.streak_broken >= 10) id = 44;
            else if (reg.streak_broken >= 5) id = 43;
            historicalAwards.push({ awardId: id, details: <>
                <p>Rompió la racha de: {normalizeDisplay(reg.loser)}</p>
                <p>Racha detenida: {reg.streak_broken} victorias</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    Final_de_fotografia[0].forEach(reg => {
        if (normalizeDisplay(reg.winner) === normalizeDisplay(teamName) || normalizeDisplay(reg.loser) === normalizeDisplay(teamName)) {
            const scs = reg.score_display.split(' - ').map(Number);
            historicalAwards.push({ awardId: 25, details: <>
                <p>Enfrentamiento: {normalizeDisplay(reg.winner)} vs {normalizeDisplay(reg.loser)}</p>
                <p>Marcador Final: {scs[0].toFixed(1)} FPTS - {scs[1].toFixed(1)} FPTS</p>
                <p>Diferencia: {Number(reg.diff).toFixed(1)} FPTS</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    sangreFriaData[0].forEach(reg => {
        if (normalizeDisplay(reg.winner) === normalizeDisplay(teamName)) {
            const scs = reg.score_display.split(' - ').map(Number);
            const high = Math.max(...scs);
            historicalAwards.push({ awardId: 24, details: <>
                <p>Ganador: {normalizeDisplay(reg.winner)} ({high.toFixed(1)} FPTS)</p>
                <p>Diferencia: {Number(reg.diff).toFixed(1)} FPTS</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    const popovichJoin = La_Antorcha_de_popovich[0]
        .filter(reg => reg.original_pick !== 'UD')
        .map(reg => ({ ...reg, picked_by: draftpicks[0].draft_picks.find(dp => dp.player === reg.player)?.picked_by }));
    
    popovichJoin.forEach(reg => {
        if (normalizeDisplay(reg.picked_by || "") === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 17, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Origen: Pick {reg.original_pick}</p>
                <p>Rendimiento: {Number(reg.fpts).toFixed(1)} FPTS</p>
                <p>Ranking Actual: Top #{reg.rank}</p>
                <p>Escalada: +{reg.diff} posiciones</p>
            </> });
        }
    });

    LA_GRAN_MURALLA[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 36, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Bloqueos: {reg.blocks}</p>
                <p>Semana: {reg.week} - Fecha: {reg.date}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    magicData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 40, details: <>
                <p>Equipo: {normalizeDisplay(reg.team)}</p>
                <p>Asistencias en el matchup: {reg.total_assists}</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    piersData[0].forEach(reg => {
        if (normalizeDisplay(reg.sunday_winner) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 35, details: <>
                <p>Ganador: {normalizeDisplay(reg.sunday_winner)}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
                <p>Marcador Domingo: {reg.score_display}</p>
                <p>Diferencia: {Number(reg.diff).toFixed(1)} FPTS</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    pipData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 41, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Stats Principales: {reg.main_stats}</p>
                <p>Stats Defensivas: {reg.defense_stats}</p>
                <p>Semana: {reg.week} vs {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    pulmondeacero[0].forEach(weekReg => {
        const topStat = weekReg.stats.find(s => s.rank === 1);
        if (topStat && normalizeDisplay(topStat.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 13, details: <>
                <p>Equipo: {normalizeDisplay(topStat.team)}</p>
                <p>Minutos Jugados: {topStat.minutes}</p>
                <p>Semana: {weekReg.week}</p>
            </> });
        }
    });

    reydelacolina[0].forEach(reg => {
        if (normalizeDisplay(reg.leader_team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 4, details: <>
                <p>Líder: {normalizeDisplay(reg.leader_team)}</p>
                <p>Récord: {reg.record}</p>
                <p>Total Puntos: {Number(reg.total_pts).toFixed(1)} FPTS</p>
                <p>Matchup Inicio: {reg.matchup_start}</p>
            </> });
        }
    });

    Sobre_la_chicharra[0].forEach(reg => {
        if (normalizeDisplay(reg.winner) === normalizeDisplay(teamName)) {
            const scs = reg.score_display.split(' - ').map(Number);
            historicalAwards.push({ awardId: 22, details: <>
                <p>Ganador: {normalizeDisplay(reg.winner)} ({scs[0].toFixed(1)} FPTS)</p>
                <p>Marcador: {scs[0].toFixed(1)} FPTS - {scs[1].toFixed(1)} FPTS</p>
                <p>Diferencia: {Number(reg.diff).toFixed(1)} FPTS</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    theDreamData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 31, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Estadísticas: {reg.steals} STL, {reg.blocks} BLK</p>
                <p>Matchup: {reg.matchup} - Día: {reg.day}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    theBigFundamentalData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 33, details: <>
                <p>Pérdidas (TO): {reg.turnovers}</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    dirtyData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 37, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Puntos Reales: {reg.points}</p>
                <p>Semana: {reg.week} ({reg.date})</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
            </> });
        }
    });

    larryLegendData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 32, details: <>
                <p>Máximo anotador de la Semana {reg.week}</p>
                <p>Puntaje: {Number(reg.score).toFixed(1)} FPTS</p>
            </> });
        }
    });

    supermanData[0].weekly_rebound_analysis.forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 30, details: <>
                <p className="font-bold mb-1">Semana {reg.week}</p>
                <p>Rebotes Totales: {reg.total_rebounds}</p>
                <div className="mt-1 border-t border-white/5 pt-1 space-y-0.5">
                    {reg.top_players.map((p, idx) => (
                        <p key={idx} className="opacity-80">{p.name}: {p.rebounds} REB</p>
                    ))}
                </div>
            </> });
        }
    });

    rebelionData[0].streak_breakers_from_bottom.forEach(entry => {
        if (normalizeDisplay(entry.winner.team) === normalizeDisplay(teamName)) {
            let awardId = 0;
            if (entry.loser.streak_broken >= 10) awardId = 47;
            else if (entry.loser.streak_broken >= 5) awardId = 46;
            else if (entry.loser.streak_broken >= 3) awardId = 45;

            if (awardId > 0) {
                historicalAwards.push({ awardId, details: <>
                    <p className="font-bold mb-1">Semana {entry.matchup}</p>
                    <p>Héroe: Rank #{entry.winner.rank}</p>
                    <p>Víctima: {normalizeDisplay(entry.loser.team)}</p>
                    <p>Racha cortada: {entry.loser.streak_broken} victorias</p>
                </> });
            }
        }
    });

    streaksdata[0].streaks_data.teams.forEach(teamReg => {
        if (normalizeDisplay(teamReg.team_name) === normalizeDisplay(teamName)) {
            teamReg.streaks.filter(s => s.type === 'win' && s.count >= 5).forEach(s => {
                let awardId = 0;
                if (s.count >= 5 && s.count <= 9) awardId = 1;
                else if (s.count >= 10 && s.count <= 18) awardId = 2;
                else if (s.count === 19) awardId = 3;

                if (awardId > 0) {
                    historicalAwards.push({ awardId, details: <>
                        <p>Duración: {s.count} victorias</p>
                        <p>Estatus: {s.status}</p>
                        <p>Periodo: Semana {s.details[0].week} - Semana {s.details[s.details.length - 1].week}</p>
                        <div className="mt-1 border-t border-white/10 pt-1">
                            {s.details.map((d, idx) => {
                                const mData = matchupsdata[0].official_results.find(res => res.matchup === d.week);
                                const gData = mData?.games.find(g => normalizeDisplay(g.winner) === normalizeDisplay(teamName) && normalizeDisplay(g.loser) === normalizeDisplay(d.opponent));
                                return <p key={idx} className="opacity-80">vs {normalizeDisplay(d.opponent)} ({gData?.score.toFixed(1)} - {gData?.score_loser.toFixed(1)})</p>
                            })}
                        </div>
                    </> });
                }
            });
        }
    });

    benchRegretData[0].forEach(entry => {
        if (normalizeDisplay(entry.team) === normalizeDisplay(teamName)) {
            entry.incidents.filter(inc => inc.severity.toLowerCase() === 'critical').forEach(inc => {
                historicalAwards.push({ awardId: 58, details: <>
                    <p className="text-amber-400 font-bold mb-1">Perdido Temp: {Number(entry.total_lost_points).toFixed(1)} FPTS</p>
                    <p>Titulares en blanco: {inc.missing_starters}</p>
                    <p>Banca: {formatParenthesesFPTS(inc.bench_backup)}</p>
                    <p>Puntos perdidos: {Number(inc.lost_points).toFixed(1)} FPTS</p>
                    <p>Matchup: {inc.matchup}</p>
                </> });
            });
        }
    });

    albanilData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 50, details: <>
                <p>Equipo: {normalizeDisplay(reg.team)}</p>
                <p>Puntuación Baja: {Number(reg.score).toFixed(1)} FPTS</p>
                <p>Beneficiado (Rival): {normalizeDisplay(reg.opponent)}</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    rachaData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            if (reg.count >= 3) {
                const awardId = reg.count >= 5 ? 53 : 52;
                historicalAwards.push({ awardId, details: <>
                    <p>Derrotas consecutivas: {reg.count}</p>
                    <p>Estado: {reg.status}</p>
                    <p>Semana del registro: {Math.max(...reg.history.map(h => h.matchup))}</p>
                    <p>Últimos rivales: {reg.history.map(h => normalizeDisplay(h.opponent)).join(', ')}</p>
                </> });
            }
        }
    });

    silbatosData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 62, details: <>
                <p>Equipo: {normalizeDisplay(reg.team)}</p>
                <p>Faltas Personales: {reg.total_fouls}</p>
                <p>Rival beneficiado: {normalizeDisplay(reg.opponent)}</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    cardioData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 61, details: <>
                <p>Jugador: {reg.player}</p>
                <p>Tiempo en cancha: {reg.minutes} minutos</p>
                <p>Producción: {Number(reg.fpts).toFixed(1)} FPTS</p>
                <p>Rival: {normalizeDisplay(reg.opponent)}</p>
                <p>Matchup: {reg.matchup}</p>
            </> });
        }
    });

    sacoBoxeoData[0].forEach(reg => {
        if (normalizeDisplay(reg.victim) === normalizeDisplay(teamName)) {
            const scores = reg.score_display.split(' - ').map(Number);
            const victimScore = Math.min(...scores);
            const winnerScore = Math.max(...scores);
            historicalAwards.push({ awardId: 55, details: <>
                <p>Víctima: {normalizeDisplay(reg.victim)} ({Number(victimScore).toFixed(1)} FPTS)</p>
                <p>Verdugo: {normalizeDisplay(reg.winner)} ({Number(winnerScore).toFixed(1)} FPTS)</p>
                <p>Diferencia: {Math.abs(Number(reg.differential)).toFixed(1)} FPTS DE DIF</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    butterfingersData[0].forEach(reg => {
        if (normalizeDisplay(reg.team) === normalizeDisplay(teamName)) {
            historicalAwards.push({ awardId: 59, details: <>
                <p>Equipo: {normalizeDisplay(reg.team)}</p>
                <p>Pérdidas Totales: {reg.turnovers}</p>
                <p>Rival beneficiado: {normalizeDisplay(reg.opponent)}</p>
                <p>Semana: {reg.week}</p>
            </> });
        }
    });

    const groupedAwards = historicalAwards.reduce((acc, curr) => {
        const awardInfo = awardsData.find(a => a.id === curr.awardId);
        const name = awardInfo ? awardInfo.name : "Premios Varios";
        if (!acc[name]) acc[name] = [];
        acc[name].push(curr);
        return acc;
    }, {} as Record<string, typeof historicalAwards>);

    return (
    <ModalWrapper onClose={onClose}>
      <div className="relative h-full flex flex-col bg-[#020617] text-white overflow-hidden overscroll-contain">
        <div className="relative p-6 shrink-0 overflow-hidden border-b border-white/5" style={{ backgroundColor: team.color + '15' }}>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020617]"></div>
             <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 z-20 transition-all text-white active:scale-95"><X size={20} /></button>
             <div className="relative z-10 flex flex-col md:flex-row items-center text-center md:text-left md:space-x-6 space-y-4 md:space-y-0 pt-4 md:pt-0">
                 <LeagueBadge color={team.color} icon={team.icon} size={80} />
                 <div>
                     <div className="flex flex-col md:flex-row items-center md:space-x-3 mb-1">
                         <h2 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">{normalizeDisplay(team.name)}</h2>
                         <span className="mt-1 md:mt-0 bg-white/10 border border-white/10 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Rank #{team.rank}</span>
                     </div>
                     <p className="text-sm font-mono text-slate-400 uppercase tracking-widest">{normalizeDisplay(team.alias)}</p>
                 </div>
             </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-8 pb-safe-bottom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                 <div className="bg-[#0f172a] p-3 md:p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center shadow-lg transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-indigo-500/10"><span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Record</span><span className="text-xl md:text-2xl font-black text-white">{team.record}</span></div>
                 <div className="bg-[#0f172a] p-3 md:p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center shadow-lg transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-indigo-500/10"><span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Fantasy PF</span><span className="text-xl md:text-2xl font-black text-indigo-400">{typeof team.fantasy.pf === 'number' ? team.fantasy.pf.toFixed(1) : team.fantasy.pf}</span></div>
                  <div className="bg-[#0f172a] p-3 md:p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center shadow-lg transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-indigo-500/10"><span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Playoff Prob</span><span className={`text-xl md:text-2xl font-black ${team.prob > 80 ? 'text-emerald-400' : 'text-amber-400'}`}>{team.prob}%</span></div>
                 <div className="bg-[#0f172a] p-3 md:p-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center shadow-lg transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-indigo-500/10"><span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Streak</span><span className="text-xl md:text-2xl font-black text-white">{displayStreak}</span></div>
            </div>

            {historicalAwards.length > 0 && (
                <div className="space-y-10">
                    <div className="flex items-center space-x-3 mb-6">
                        <Medal size={20} className="text-indigo-500"/>
                        <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] italic">Hazañas y Penitencias</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                    </div>

                    {Object.entries(groupedAwards).map(([awardName, instances], gIdx) => {
                        const isShame = instances[0].awardId >= 50;
                        return (
                            <div key={gIdx} className="space-y-4">
                                <div className="flex items-center justify-between pl-1">
                                    <h4 className={`text-[11px] font-black uppercase tracking-widest flex items-center ${isShame ? 'text-red-400' : 'text-indigo-400'}`}>
                                        {isShame ? <Skull size={12} className="mr-2"/> : <Star size={12} className="mr-2"/>}
                                        {awardName} <span className="ml-2 opacity-50 font-mono">({instances.length})</span>
                                    </h4>
                                </div>
                                <div className="grid grid-cols-4 sm:grid-cols-6 md:flex md:flex-wrap gap-4 pl-1">
                                    {instances.map((ach, i) => {
                                        const info = awardsData.find(a => a.id === ach.awardId);
                                        if (!info) return null;
                                        return <HistoricalMedal key={i} award={info} details={ach.details} index={i} total={instances.length} />;
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
      </div>
    </ModalWrapper>
  );
};

const TeamTicketCard = ({ team, onClick }: { team: Team, onClick: () => void }) => {
    const perfDiff = team.draftPick - team.rank;
    let perfIcon = <Minus size={10} className="text-slate-500" />;
    if (perfDiff > 0) perfIcon = <TrendingUp size={10} className="text-emerald-500" />;
    else if (perfDiff < 0) perfIcon = <TrendingDown size={10} className="text-red-500" />;
    let statusBadge = <span className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-[8px] md:text-[9px] font-bold text-red-500 uppercase tracking-wider animate-pulse whitespace-nowrap">Eliminado / Lottery</span>;
    if (team.rank <= 2) statusBadge = <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-red-500/20 text-[8px] md:text-[9px] font-bold text-emerald-400 uppercase tracking-wider animate-pulse whitespace-nowrap">Pase Directo Semis</span>;
    else if (team.rank <= 6) statusBadge = <span className="px-2 py-0.5 rounded bg-slate-500/10 border border-white/10 text-[8px] md:text-[9px] font-bold text-slate-300 uppercase tracking-wider animate-pulse whitespace-nowrap">Clasifica Cuartos</span>;
    const isLeader = team.rank === 1;
    return (
        <div onClick={onClick} className={`w-full bg-[#0f172a] rounded-[1.5rem] border overflow-hidden relative active:scale-[0.98] transition-all duration-300 ease-out shadow-xl group cursor-pointer h-full flex flex-col hover:scale-[1.03] hover:z-10 hover:shadow-indigo-500/20 ${isLeader ? 'border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'border-white/5'}`}>
            <div className={`relative p-4 md:p-5 flex items-center justify-between z-10 bg-gradient-to-br from-slate-900 to-[#0f172a]`}>
                <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: team.color }}></div>
                <div className="flex items-center space-x-3 md:space-x-4 flex-1 min-w-0">
                    <div className="flex flex-col items-center justify-center w-6 md:w-8 relative shrink-0">
                        <span className={`text-xl md:text-2xl font-black italic leading-none ${isLeader ? 'text-amber-400' : 'text-slate-700'}`}>#{team.rank}</span>
                    </div>
                    <div className="relative shrink-0">
                        <LeagueBadge color={team.color} icon={team.icon} size={42} /> 
                        {team.id === 6 && (
                            <div className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-300 to-amber-500 text-black p-1.5 rounded-full border-4 border-[#0f172a] shadow-[0_0_15px_rgba(251,191,36,0.6)] z-20 flex flex-col items-center justify-center transform group-hover:scale-110 transition-transform">
                                <Crown size={10} strokeWidth={3} fill="currentColor"/>
                            </div>
                        )}
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="flex flex-col items-start mb-1">
                             <h3 className={`font-black text-white uppercase tracking-tight leading-none mr-2 text-base md:text-lg truncate w-full`}>{normalizeDisplay(team.name)}</h3>
                             <div className="mt-1">{statusBadge}</div>
                        </div>
                        <p className="text-[9px] md:text-[10px] text-slate-400 font-mono uppercase tracking-wider truncate">{normalizeDisplay(team.alias)}</p>
                    </div>
                </div>
                <div className="text-right flex flex-col items-end shrink-0 pl-2">
                    <div className="text-xl md:text-2xl font-black text-white tracking-tight">{team.record}</div>
                    <div className="mt-1 flex items-center space-x-1.5 bg-black/40 px-2 py-1 rounded border border-white/5">
                        <span className="text-[8px] font-mono text-slate-500 uppercase">PICK #{team.draftPick}</span>
                        <div className="flex items-center space-x-0.5">{perfIcon}</div>
                    </div>
                </div>
            </div>
            <div className="px-3 md:px-5 py-3 bg-[#0b1120] border-t border-b border-white/5 flex justify-between items-center relative mt-auto">
                 <div className="absolute -left-1.5 top-1/2 w-3 h-3 bg-[#020617] rounded-full"></div>
                 <div className="absolute -right-1.5 top-1/2 w-3 h-3 bg-[#020617] rounded-full"></div>
                 <div className="flex flex-col items-center w-1/4 border-r border-white/5">
                     <span className="text-[8px] md:text-[9px] text-slate-500 font-bold uppercase mb-0.5">Dif</span>
                     <span className={`text-[10px] md:text-xs font-mono font-bold ${team.fantasy.diff.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>{team.fantasy.diff}</span>
                 </div>
                 <div className="flex flex-col items-center w-1/4 border-r border-white/5">
                     <span className="text-[8px] md:text-[9px] text-slate-500 font-bold uppercase mb-0.5">PF</span>
                     <span className={`text-[10px] md:text-xs font-mono font-bold text-white`}>{typeof team.fantasy.pf === 'number' ? team.fantasy.pf.toFixed(1) : team.fantasy.pf}</span>
                 </div>
                 <div className="flex flex-col items-center w-1/4 border-r border-white/5">
                     <span className="text-[8px] md:text-[9px] text-slate-500 font-bold uppercase mb-0.5">GB</span>
                     <span className={`text-[10px] md:text-xs font-mono font-bold text-amber-400`}>{team.gb}</span>
                 </div>
                 <div className="flex flex-col items-center w-1/4">
                     <span className="text-[8px] md:text-[9px] text-slate-500 font-bold uppercase mb-0.5">Moves</span>
                     <span className={`text-[10px] md:text-xs font-mono font-bold text-indigo-400`}>{team.moves}</span>
                 </div>
            </div>
            {/* ORDEN 1: Limpieza de etiquetas inferiores */}
            <div className="px-3 md:px-5 py-3 bg-[#0f172a] flex items-center justify-end">
                <div className="flex items-center space-x-2 shrink-0">
                     <span className="text-[8px] md:text-[9px] font-bold text-slate-500 uppercase hidden sm:block">Prob</span>
                     <div className="w-12 md:w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${team.prob > 80 ? 'bg-emerald-500' : team.prob < 30 ? 'bg-red-500' : 'bg-amber-500'}`} style={{ width: `${team.prob}%` }}></div>
                     </div>
                     <span className={`text-[9px] font-bold ${team.prob > 80 ? 'text-emerald-500' : 'text-slate-400'}`}>{team.prob}%</span>
                </div>
            </div>
        </div>
    )
}

const StandingsView = ({ onSelectTeam }: { onSelectTeam: (t: Team) => void }) => {
  const mergedTeams = standings2026[0].standings.map(std => {
        const staticData = teamsData.find(t => normalizeDisplay(t.name) === normalizeDisplay(std.team_name));
        const seasonData = season_stats[0].find(s => normalizeDisplay(s.team) === normalizeDisplay(std.team_name));
        const oddsData = playoffods.find(o => normalizeDisplay(o.team) === normalizeDisplay(std.team_name));
        
        if (!staticData) return null;
        
        const ptsTotal = seasonData?.points.total || 0;
        const ptsAgainst = seasonData?.points.against || 0;
        const diffVal = ptsTotal - ptsAgainst;
        const diffStr = diffVal > 0 ? `+${diffVal.toFixed(1)}` : diffVal.toFixed(1);
        
        return {
            ...staticData,
            rank: std.rank,
            name: std.team_name,
            record: `${std.w}-${std.l}-${std.t}`,
            gb: std.gb === 0 ? '--' : std.gb.toFixed(1),
            moves: seasonData?.mov || 0,
            prob: oddsData?.playoff_probability ?? 0,
            fantasy: { ...staticData.fantasy, pf: std.pts_for, diff: diffStr }
        } as Team;
  }).filter(Boolean) as Team[];
  const sortedTeams = mergedTeams.sort((a, b) => a.rank - b.rank);
  return (
      <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
        <div className="flex flex-col mb-6 pt-2">
            <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-2">Clasificación General</h2>
            <div className="bg-[#0f172a] border border-white/5 rounded-xl p-3 mb-2 flex flex-wrap gap-x-4 gap-y-2 max-w-fit">
                <div className="flex items-center space-x-1.5"><Crown size={12} className="text-amber-500" fill="currentColor"/><span className="text-[9px] font-bold text-slate-400 uppercase">Campeón Defensor</span></div>
                <div className="flex items-center space-x-1.5"><span className="text-[9px] font-mono font-bold text-slate-500 bg-black/40 px-1.5 py-0.5 rounded border border-white/5">PICK #</span><span className="text-[9px] font-bold text-slate-400 uppercase">Posición Draft</span></div>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {sortedTeams.map((team, idx) => (
                <div key={team.id} className="fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}><TeamTicketCard team={team} onClick={() => onSelectTeam(team)} /></div>
            ))}
        </div>
      </div>
  );
};

// --- ORDEN 2 & 3: BARRAS DE PROGRESO ANIMADAS ---
const H2HBar = ({ label, valueA, valueB, colorA, colorB }: { label: string, valueA: number, valueB: number, colorA: string, colorB: string }) => {
    const [animate, setAnimate] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setAnimate(true), 300);
        return () => clearTimeout(timer);
    }, []);

    const total = valueA + valueB || 1;
    const pctA = (valueA / total) * 100;
    const pctB = (valueB / total) * 100;

    return (
        <div className="w-full mt-4 first:mt-2">
            <div className="flex justify-between items-center px-1 mb-1.5">
                <span className="text-[9px] font-black text-white bg-white/5 px-1.5 py-0.5 rounded border border-white/5">{valueA}</span>
                <span className="text-[8px] font-black uppercase text-slate-500 tracking-[0.2em]">{label}</span>
                <span className="text-[9px] font-black text-white bg-white/5 px-1.5 py-0.5 rounded border border-white/5">{valueB}</span>
            </div>
            <div className="relative h-2 w-full rounded-full bg-slate-900 border border-white/5 overflow-hidden flex shadow-inner">
                 <div 
                    style={{ 
                        width: `${pctA}%`, 
                        backgroundColor: colorA,
                        transform: animate ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left'
                    }} 
                    className="h-full transition-transform duration-[1200ms] ease-out shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                 ></div>
                 <div 
                    style={{ 
                        width: `${pctB}%`, 
                        backgroundColor: colorB,
                        transform: animate ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'right'
                    }} 
                    className="h-full ml-auto transition-transform duration-[1200ms] ease-out shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                 ></div>
            </div>
        </div>
    );
};

const parseMarkdownToHTML = (text: string | undefined | null) => {
    if (typeof text !== 'string') return "";
    let html = text.replace(/^### (.*$)/gim, '<h3 class="text-sm font-bold text-indigo-400 uppercase tracking-widest mt-4 mb-2">$1</h3>').replace(/^## (.*$)/gim, '<h2 class="text-base font-black text-white uppercase tracking-tight mt-5 mb-3 border-b border-white/10 pb-1">$1</h2>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-black">$1</strong>').replace(/\*(.*?)\*/g, '<em class="text-indigo-300 not-italic">$1</em>').replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc text-slate-300">$1</li>').replace(/\n/g, '<br/>');
    return html;
};

interface PredictionState { text: string; loadingAudio: boolean; playingAudio: boolean; progress: number; stopFn?: () => void; }

const MatchupsView = () => {
    const [activePredictions, setActivePredictions] = useState<Record<string, PredictionState>>({});
    const activePredictionsRef = useRef(activePredictions);
    useEffect(() => { activePredictionsRef.current = activePredictions; }, [activePredictions]);
    const [analyzingMatch, setAnalyzingMatch] = useState<string | null>(null);
    
    const allMatchups = versus.flatMap(v => v.matchup_history.flatMap(h => h.results.map(r => ({...r, matchup_id: h.matchup_id, date_range: h.date_range}))));
    const scheduledGames = allMatchups.filter(m => m.status === 'scheduled');
    const completedGames = allMatchups.filter(m => m.status === 'completed');

    useEffect(() => { return () => { Object.values(activePredictionsRef.current).forEach((p: any) => { if (p.stopFn) p.stopFn(); }); }; }, []);
    
    const handlePredict = async (teamA: string, teamB: string, matchKey: string) => {
        setAnalyzingMatch(matchKey);
        const pred = await getMatchupPrediction(teamA, teamB);
        setActivePredictions(prev => ({ ...prev, [matchKey]: { text: pred.text, loadingAudio: false, playingAudio: false, progress: 0 } }));
        setAnalyzingMatch(null);
    };

    const handleRecap = async (winner: string, loser: string, dateRange: string, matchKey: string) => {
        setAnalyzingMatch(matchKey);
        const recap = await getMatchupRecap(winner, loser, dateRange);
        setActivePredictions(prev => ({ ...prev, [matchKey]: { text: recap.text, loadingAudio: false, playingAudio: false, progress: 0 } }));
        setAnalyzingMatch(null);
    };

    // Fix: removed duplicate handleAudioToggle function
    const handleAudioToggle = async (matchKey: string, text: string) => {
        const current = activePredictions[matchKey];
        if (current?.playingAudio || current?.loadingAudio) {
            if (current && current.stopFn) current.stopFn();
            setActivePredictions(prev => ({ ...prev, [matchKey]: { ...current, playingAudio: false, loadingAudio: false, progress: 0, stopFn: undefined } }));
            return;
        }
        setActivePredictions(prev => ({ ...prev, [matchKey]: { ...current, loadingAudio: true, progress: 0 } }));
        const startTime = Date.now();
        const intervalId = setInterval(() => {
            setActivePredictions(prev => {
                const state = prev[matchKey];
                if (!state?.loadingAudio || state.progress >= 100) { clearInterval(intervalId); return prev; }
                const elapsedSeconds = (Date.now() - startTime) / 1000;
                let nextProgress = elapsedSeconds <= 30 ? elapsedSeconds * 2.0 : elapsedSeconds <= 70 ? 60 + ((elapsedSeconds - 30) * 0.625) : 85 + ((elapsedSeconds - 70) * 0.3);
                if (nextProgress > 99) nextProgress = 99;
                return { ...prev, [matchKey]: { ...state, progress: nextProgress } };
            });
        }, 100); 
        try {
            const controller = await generateSpeech(text);
            clearInterval(intervalId);
            setActivePredictions(prev => ({ ...prev, [matchKey]: { ...prev[matchKey], progress: 100 } }));
            setTimeout(() => { setActivePredictions(prev => ({ ...prev, [matchKey]: { ...prev[matchKey], loadingAudio: false, playingAudio: true, stopFn: controller.stop } })); }, 700); 
        } catch (e) {
            clearInterval(intervalId);
            setActivePredictions(prev => ({ ...prev, [matchKey]: { ...current, loadingAudio: false, progress: 0 } }));
        }
    };

    const handleClosePrediction = (matchKey: string) => {
        const current = activePredictions[matchKey];
        if (current && current.stopFn) current.stopFn();
        setActivePredictions(prev => { const next = { ...prev }; delete next[matchKey]; return next; });
    };

    const getTeamMeta = (name: string | undefined) => {
        if (!name) return { color: '#64748b', icon: <Users size={24}/>, rank: 99, record: "0-0-0" };
        const found = teamsData.find(t => normalizeDisplay(t.name) === normalizeDisplay(name) || normalizeDisplay(t.alias) === normalizeDisplay(name));
        if (found) {
             const standing = standings2026[0].standings.find(s => normalizeDisplay(s.team_name) === normalizeDisplay(found.name));
             const realRecord = standing ? `${standing.w}-${standing.l}-${standing.t}` : found.record;
             const realRank = standing ? standing.rank : found.rank;
             return { ...found, record: realRecord, rank: realRank };
        }
        return { color: '#64748b', icon: <Users size={24}/>, rank: 99, record: "0-0-0" };
    };

    const getRankBadgeStyle = (rank: number) => {
        if (rank === 1) return "bg-gradient-to-br from-yellow-300 to-amber-500 text-black border-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.5)]";
        if (rank === 2) return "bg-gradient-to-br from-slate-300 to-slate-400 text-black border-slate-200 shadow-[0_0_10px_rgba(226,232,240,0.5)]";
        if (rank === 3) return "bg-gradient-to-br from-amber-700 to-orange-900 text-amber-100 border-amber-800 shadow-[0_0_10px_rgba(180,83,9,0.5)]";
        if (rank <= 6) return "bg-indigo-600 text-white border-indigo-400 shadow-[0_0_10px_rgba(79,70,229,0.5)]";
        return "bg-slate-800 text-slate-500 border-slate-700 shadow-none";
    };

    const renderCard = (game: any, idx: number, type: 'scheduled' | 'completed') => {
        const isScheduled = type === 'scheduled';
        const teamA_Name = isScheduled ? game.team_a : game.winner;
        const teamB_Name = isScheduled ? game.team_b : game.loser;
        const teamA = getTeamMeta(teamA_Name);
        const teamB = getTeamMeta(teamB_Name);
        const matchKey = `${type}-${idx}`;
        const predData = activePredictions[matchKey];
        const ptsA = !isScheduled ? game.winner_fpts : 0;
        const ptsB = !isScheduled ? game.loser_fpts : 0;
        const isTie = !isScheduled && Math.abs(ptsA - ptsB) < 0.01;

        // ORDEN 1: Lógica de Series
        const seriesKey = `${normalizeDisplay(teamA_Name).toUpperCase()}_vs_${normalizeDisplay(teamB_Name).toUpperCase()}`;
        const seriesData = seriesStatsDatabase[seriesKey] || seriesStatsDatabase[`${normalizeDisplay(teamB_Name).toUpperCase()}_vs_${normalizeDisplay(teamA_Name).toUpperCase()}`];
        
        // Ajustar orden si la llave está invertida en la DB
        const isSwapped = seriesKey !== `${normalizeDisplay(teamA_Name).toUpperCase()}_vs_${normalizeDisplay(teamB_Name).toUpperCase()}`;
        const s_valA = isSwapped ? seriesData?.season.team_b : seriesData?.season.team_a;
        const s_valB = isSwapped ? seriesData?.season.team_a : seriesData?.season.team_b;
        const h_valA = isSwapped ? seriesData?.history.team_b : seriesData?.history.team_a;
        const h_valB = isSwapped ? seriesData?.history.team_a : seriesData?.history.team_b;

        return (
            <div key={matchKey} className="bg-[#0f172a] border border-white/5 rounded-3xl overflow-hidden group hover:border-white/10 transition-all duration-300 ease-out fade-in-up flex flex-col shadow-lg hover:scale-[1.03] hover:z-10 hover:shadow-2xl hover:shadow-indigo-500/10">
                <div className="p-4 bg-[#0b1120] flex justify-between items-center border-b border-white/5">
                    <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">{game.game_label}</span>
                    {isScheduled && (<button onClick={() => handlePredict(teamA_Name, teamB_Name, matchKey)} disabled={analyzingMatch !== null || !!predData} className={`flex items-center space-x-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-colors ${predData ? 'text-indigo-400 bg-indigo-950/30 border-indigo-500/30 cursor-default' : 'text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/30 border-indigo-500/20 active:scale-95'}`}>{analyzingMatch === matchKey ? <Loader2 size={12} className="animate-spin mr-1"/> : <Sparkles size={12} className="mr-1"/>}<span>{predData ? 'Análisis Listo' : 'Predicción AI'}</span></button>)}
                    {!isScheduled && (<div className="flex items-center space-x-2"><button onClick={() => handleRecap(game.winner, game.loser, game.date_range, matchKey)} disabled={analyzingMatch !== null || !!predData} className={`flex items-center space-x-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-colors ${predData ? 'text-emerald-400 bg-emerald-950/30 border-emerald-500/30 cursor-default' : 'text-emerald-300 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/30 border-indigo-500/20 active:scale-95'}`}>{analyzingMatch === matchKey ? <Loader2 size={12} className="animate-spin mr-1"/> : <BrainCircuit size={12} className="mr-1"/>}<span>{predData ? 'Análisis Listo' : 'Resumen AI'}</span></button></div>)}
                </div>
                <div className="p-4 md:p-6 pb-2 relative flex-1 flex flex-col justify-center">
                        <div className="flex flex-col md:flex-row items-center justify-between w-full mb-6 gap-4 md:gap-0">
                            <div className="flex flex-col items-center text-center w-full md:w-[35%] group/team cursor-pointer transition-transform active:scale-95">
                                <div className="relative mb-3"><LeagueBadge color={teamA.color} icon={teamA.icon} size={56} /><div className={`absolute -bottom-2 -right-1 w-6 h-6 flex items-center justify-center rounded-full border-2 text-[9px] font-black z-20 ${getRankBadgeStyle(teamA.rank)}`}>#{teamA.rank}</div></div>
                                <div className="flex items-center justify-center mb-1"><span className={`text-xs font-black uppercase leading-tight ${!isScheduled ? 'text-emerald-400' : 'text-white'} truncate max-w-full`}>{normalizeDisplay(teamA_Name)}</span></div>
                                {isScheduled ? (<span className="text-[9px] text-slate-500 font-mono mt-0.5">{teamA.record}</span>) : (<div className="flex flex-col items-center">{!isTie && <span className="mb-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[7px] md:text-[8px] font-bold uppercase tracking-wider shadow-gradient-emer">GANADOR</span>}{isTie && <span className="mb-1 px-1.5 py-0.5 rounded-full bg-slate-600 text-white text-[7px] md:text-[8px] font-bold uppercase tracking-wider">EMPATE</span>}<span className="text-sm font-black text-emerald-400 font-mono">{Number(game.winner_fpts).toFixed(1)}</span></div>)}
                            </div>
                            <div className="text-center w-full md:w-[30%] z-10 flex flex-col justify-center items-center">
                                <span className="text-2xl font-black italic text-slate-700/50">VS</span>
                                {!isScheduled && <span className="text-[9px] text-slate-500 mt-1 uppercase tracking-widest whitespace-nowrap bg-black/30 px-2 py-0.5 rounded-full">{game.date_range}</span>}
                            </div>
                            <div className="flex flex-col items-center text-center w-full md:w-[35%] group/team cursor-pointer transition-transform active:scale-95">
                                <div className="relative mb-3"><LeagueBadge color={teamB.color} icon={teamB.icon} size={56} /><div className={`absolute -bottom-2 -right-1 w-6 h-6 flex items-center justify-center rounded-full border-2 text-[9px] font-black z-20 ${getRankBadgeStyle(teamB.rank)}`}>#{teamB.rank}</div></div>
                                <div className="flex items-center justify-center mb-1"><span className={`text-xs font-black uppercase leading-tight ${!isScheduled ? 'text-red-500' : 'text-white'} truncate max-w-full`}>{normalizeDisplay(teamB_Name)}</span></div>
                                {isScheduled ? (<span className="text-[9px] text-slate-500 font-mono mt-0.5">{teamB.record}</span>) : (<div className="flex flex-col items-center">{isTie && <span className="mb-1 px-1.5 py-0.5 rounded-full bg-slate-600 text-white text-[7px] md:text-[8px] font-bold uppercase tracking-wider">EMPATE</span>}{!isTie && <div className="h-[21px] w-full"></div>}<span className="text-sm font-black text-red-500 font-mono">{Number(game.loser_fpts).toFixed(1)}</span></div>)}
                            </div>
                        </div>

                        {/* ORDEN 2 & 4: Barras de Rivalidad en la base de la tarjeta */}
                        <div className="border-t border-white/5 pt-4 pb-2 space-y-4">
                            {seriesData && (
                                <>
                                    <H2HBar 
                                        label="SERIE TEMPORADA" 
                                        valueA={s_valA ?? 0} 
                                        valueB={s_valB ?? 0} 
                                        colorA={teamA.color} 
                                        colorB={teamB.color} 
                                    />
                                    <H2HBar 
                                        label="HISTÓRICO TOTAL" 
                                        valueA={h_valA ?? 0} 
                                        valueB={h_valB ?? 0} 
                                        colorA={teamA.color} 
                                        colorB={teamB.color} 
                                    />
                                </>
                            )}
                        </div>

                        {predData && (
                            <div className="mt-4 mb-4 bg-slate-900/90 border-t border-white/5 p-4 rounded-xl animate-fade-in relative overflow-hidden">
                                <div className="flex justify-between items-start mb-3 border-b border-white/10 pb-2">
                                    <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center"><BrainCircuit className="mr-1.5" size={12}/> Oráculo AI</h3>
                                    <div className="flex space-x-1">
                                        <button onClick={() => handleAudioToggle(matchKey, predData.text)} className={`p-1.5 rounded transition-all flex items-center space-x-2 ${predData.playingAudio ? 'bg-red-500/20 text-red-400' : predData.loadingAudio ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-500/20 text-indigo-300'}`} disabled={predData.loadingAudio}>{predData.loadingAudio ? <Loader2 size={12} className="animate-spin mr-1"/> : predData.playingAudio ? <Square size={12} fill="currentColor" /> : <Volume2 size={12} />}</button>
                                        <button onClick={() => handleClosePrediction(matchKey)} className="p-1.5 text-slate-500 hover:text-white"><X size={12}/></button>
                                    </div>
                                </div>
                                {predData.loadingAudio && (<div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mb-3"><div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${predData.progress}%` }}></div></div>)}
                                <div className="prose prose-invert prose-sm max-w-none text-[11px] leading-relaxed text-slate-300 font-sans" dangerouslySetInnerHTML={{ __html: parseMarkdownToHTML(predData.text) }}></div>
                            </div>
                        )}
                </div>
            </div>
        );
    };
    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
            <div className="mb-12">
                <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-6 pt-2 border-b border-white/10 pb-4">Próximos Enfrentamientos</h2>
                {scheduledGames.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">{scheduledGames.map((game, idx) => renderCard(game, idx, 'scheduled'))}</div>) : (<div className="text-center p-8 bg-slate-900/50 rounded-2xl border border-white/5 text-slate-500 text-sm font-mono uppercase">No hay juegos programados.</div>)}
            </div>
            <div>
                <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-6 pt-2 border-b border-white/10 pb-4">Resultados Recientes</h2>
                {completedGames.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">{completedGames.map((game, idx) => renderCard(game, idx, 'completed'))}</div>) : (<div className="text-center p-8 bg-slate-900/50 rounded-2xl border border-white/5 text-slate-500 text-sm font-mono uppercase">No hay resultados recientes.</div>)}
            </div>
        </div>
    );
};

const EfficiencyCard: React.FC<{ team: any, idx: number }> = ({ team, idx }) => {
    const [animateBar, setAnimateBar] = useState(false);
    useEffect(() => { const timer = setTimeout(() => setAnimateBar(true), 200); return () => clearTimeout(timer); }, []);
    const teamMeta = teamsData.find(t => normalizeDisplay(t.name) === normalizeDisplay(team.team_name));
    const color = teamMeta?.color || '#64748b';
    const icon = teamMeta?.icon || <Users size={20}/>;
    const total = team.days_won + team.days_lost + team.ties;
    const wPct = (team.days_won / total) * 100;
    const tPct = (team.ties / total) * 100;
    const lPct = (team.days_lost / total) * 100;
    return (
        <div className="bg-[#0f172a] rounded-2xl border border-white/5 p-4 md:p-5 shadow-lg relative overflow-hidden group hover:border-white/10 transition-all duration-300 ease-out fade-in-up hover:scale-[1.03] hover:z-10 hover:shadow-xl hover:shadow-indigo-500/10">
             <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-3 md:space-x-4"><LeagueBadge color={color} icon={icon} size={42} /><div><div className="text-sm font-black text-white uppercase tracking-tight">{normalizeDisplay(team.team_name)}</div><div className="text-[10px] text-slate-400 font-mono mt-0.5 font-bold">W-L-T: <span className="text-white">{team.days_won}-{team.days_lost}-{team.ties}</span></div></div></div>
                <div className="text-right"><div className="text-2xl md:text-3xl font-black text-white leading-none">{Math.round(team.efficiency_pct)}%</div><div className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mt-1">Eficiencia</div></div>
             </div>
             <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-wider mb-1.5 px-0.5"><span className="text-emerald-400">{team.days_won} W</span>{team.ties > 0 && <span className="text-amber-400">{team.ties} T</span>}<span className="text-red-500">{team.days_lost} L</span></div>
             <div className="h-3 w-full bg-slate-800 rounded-full flex overflow-hidden justify-center">
                 <div className={`flex w-full h-full transition-transform duration-1000 ease-out origin-center ${animateBar ? 'scale-x-100' : 'scale-x-0'}`}>
                    <div style={{ width: `${wPct}%` }} className="h-full bg-emerald-500"></div>
                    {tPct > 0 && <div style={{ width: `${tPct}%` }} className="h-full bg-amber-400"></div>}
                    <div style={{ width: `${lPct}%` }} className="h-full bg-red-500"></div>
                </div>
             </div>
        </div>
    );
}

const StatsView = () => {
    const report = eficienciajor[0].efficiency_report.sort((a,b) => b.efficiency_pct - a.efficiency_pct);
    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
            <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-6 pt-2 border-b border-white/10 pb-4">Eficiencia en Jornadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">{report.map((team, idx) => (<EfficiencyCard key={idx} team={team} idx={idx} />))}</div>
        </div>
    );
};

const FantasyView = () => {
    const allPlayers = fantasyPlayerDB.teams.flatMap(t => t.players.map(p => ({...p, team: t.team_name})));
    const topPlayers = allPlayers.sort((a,b) => b.tot - a.tot).slice(0, 100);
    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
            <div className="mb-6 pt-2 border-b border-white/10 pb-4"><h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-1">Top 100 Fantasy Players</h2><span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Análisis de valor vs draft pick</span></div>
            <div className="bg-[#0f172a] rounded-2xl border border-white/5 overflow-hidden">
                <div className="overflow-x-auto custom-scrollbar relative">
                    <table className="w-full text-left">
                        <tbody className="text-xs font-mono text-slate-300 divide-y divide-white/5">
                            {topPlayers.map((p, i) => {
                                const draftInfo = draftpicks[0].draft_picks.find(d => d.player === p.name);
                                const currentRank = i + 1;
                                let pickDisplay, valueDisplay;
                                
                                // ORDEN 1 & 3: Definición de JOYA DEL WAIVER para agentes libres
                                if (!draftInfo) {
                                    pickDisplay = <span className="text-slate-500 italic">Waiver</span>;
                                    valueDisplay = (
                                        <span className="text-cyan-400 font-bold uppercase flex items-center justify-center gap-1.5 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                                            <Gem size={12} className="text-cyan-400" fill="currentColor"/> 
                                            JOYA DEL WAIVER
                                        </span>
                                    );
                                } else {
                                    pickDisplay = <span className="text-slate-400">#{draftInfo.pick} ({draftInfo.round})</span>;
                                    const pick = draftInfo.pick;
                                    const diff = pick - currentRank;
                                    let statusText = "Justo", statusColor = "text-slate-500", icon = null;
                                    
                                    if (diff > 0) {
                                        // ORDEN 2: Filtro de Exclusión de Draft - Nunca asignar 'JOYA DEL WAIVER' si fue drafteado
                                        // Los jugadores con diff >= 60 ahora muestran 'Perfecto' preservando lógica general
                                        if (diff >= 50) { statusText = "Perfecto"; statusColor = "text-green-400 font-black"; }
                                        else if (diff >= 30) { statusText = "Excelente"; statusColor = "text-emerald-500 font-bold"; }
                                        else if (diff >= 20) { statusText = "Muy Bien"; statusColor = "text-emerald-400 font-bold"; }
                                        else if (diff >= 5) { statusText = "Bien"; statusColor = "text-emerald-300"; }
                                        if (diff >= 5) icon = <TrendingUp size={10} className="mr-1" />;
                                    } else if (diff < 0) {
                                        const absDiff = Math.abs(diff);
                                        if (absDiff >= 61) { statusText = "DECEPCIÓN"; statusColor = "text-rose-400 font-black bg-rose-950/30 px-1 rounded mx-auto border border-rose-900/50 flex justify-center items-center whitespace-nowrap"; icon = <Skull size={10} className="mr-1.5" />; }
                                        else if (absDiff >= 50) { statusText = "Muy Mal"; statusColor = "text-red-600 font-bold"; }
                                        else if (absDiff >= 35) { statusText = "Mal"; statusColor = "text-red-400"; }
                                        else if (absDiff >= 25) { statusText = "Mal"; statusColor = "text-orange-500"; }
                                        else if (absDiff >= 10) { statusText = "Medio"; statusColor = "text-orange-300"; }
                                        if (absDiff >= 10 && absDiff < 61) icon = <TrendingDown size={10} className="mr-1" />;
                                    }
                                    valueDisplay = (<span className={`text-[9px] font-bold uppercase flex items-center justify-center ${statusColor}`}>{icon} {statusText}</span>);
                                }
                                return (
                                    <tr key={i} className="hover:bg-white/5 transition-colors">
                                        <td className="p-3 text-center text-slate-500">{currentRank}</td>
                                        <td className="p-3 font-bold text-white font-sans whitespace-nowrap">{p.name}</td>
                                        <td className="p-3 text-slate-400 text-[10px] uppercase whitespace-nowrap">{normalizeDisplay(p.team)}</td>
                                        <td className="p-3 text-right text-indigo-400 font-black whitespace-nowrap">{p.tot.toFixed(1)}</td>
                                        <td className="p-3 text-center font-mono text-[10px] whitespace-nowrap">{pickDisplay}</td>
                                        <td className="p-3 text-center whitespace-nowrap">{valueDisplay}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
};

const RealStatsView = () => {
    const getValue = (obj: any, path: string) => path.split('.').reduce((acc, part) => acc && acc[part], obj);
    const categories = [{ id: 'points.total', label: 'PTS', inverse: false }, { id: 'points.against', label: 'PA', inverse: true }, { id: 'mov', label: 'MOV', inverse: false }, { id: 'stats.reb', label: 'REB', inverse: false }, { id: 'stats.ast', label: 'AST', inverse: false }, { id: 'stats.stl', label: 'STL', inverse: false }, { id: 'stats.blk', label: 'BLK', inverse: false }, { id: 'stats.to', label: 'TO', inverse: true }, { id: 'stats.fls', label: 'PF', inverse: true }, { id: 'achievements.dd', label: 'DD', inverse: false }, { id: 'achievements.td', label: 'TD', inverse: false }, { id: 'achievements.qd', label: 'QD', inverse: false },];
    const extremes: Record<string, { best: number, worst: number, min: number, max: number }> = {};
    categories.forEach(cat => {
        const values = season_stats[0].map(team => getValue(team, cat.id));
        const minVal = Math.min(...values), maxVal = Math.max(...values);
        extremes[cat.id] = { best: cat.inverse ? minVal : maxVal, worst: cat.inverse ? maxVal : minVal, min: minVal, max: maxVal };
    });
    const getHeatmapColor = (val: number, min: number, max: number, inverse: boolean) => {
        if (max === min) return 'text-slate-400';
        let pct = (val - min) / (max - min); if (inverse) pct = 1 - pct;
        if (pct >= 0.9) return 'text-emerald-500'; if (pct >= 0.75) return 'text-emerald-300'; if (pct >= 0.5) return 'text-yellow-400'; if (pct >= 0.25) return 'text-orange-400'; return 'text-red-500';
    };
    const stats = season_stats[0];
    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
             <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-6 pt-2 border-b border-white/10 pb-4">Estadísticas NBA Acumuladas</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {stats.map((team, i) => {
                    const teamMeta = teamsData.find(t => normalizeDisplay(t.name) === normalizeDisplay(team.team));
                    return (
                        <div key={i} className="bg-[#0b1120] rounded-2xl border border-white/5 p-4 shadow-lg hover:border-white/10 transition-all duration-300 ease-out flex flex-col hover:scale-[1.03] hover:z-10 hover:shadow-xl">
                             <div className="flex items-center space-x-3 mb-4 border-b border-white/5 pb-3">
                                <LeagueBadge color={teamMeta?.color || '#64748b'} icon={teamMeta?.icon || <Users size={16}/>} size={36} />
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-sm font-black text-white uppercase tracking-tight truncate">{normalizeDisplay(team.team)}</h3>
                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Rank #{team.rank}</span>
                                </div>
                             </div>
                             <div className="grid grid-cols-3 gap-2">
                                {categories.map((cat, idx) => {
                                    const val = getValue(team, cat.id), { best, worst, min, max } = extremes[cat.id], isBest = val === best, isWorst = val === worst;
                                    let boxStyle = "bg-[#020617] border-white/5"; const textStyle = getHeatmapColor(val, min, max, cat.inverse);
                                    if (isBest) boxStyle = "bg-yellow-500/10 border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.1)]"; else if (isWorst) boxStyle = "bg-red-500/10 border-red-500/50";
                                    return (
                                        <div key={idx} className={`relative p-1.5 rounded-lg border ${boxStyle} flex flex-col items-center justify-center h-14 transform transition-all duration-200 active:scale-95 group/cell`}>
                                            <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-0.5">{cat.label}</span>
                                            <CountUp value={val.toString()} className={`text-xs font-black font-mono leading-none ${textStyle}`} />
                                            {isBest && <Crown size={8} className="absolute top-1 right-1 text-yellow-500 fill-yellow-500 animate-pulse"/>}
                                            {isWorst && <Skull size={8} className="absolute top-1 right-1 text-red-500 opacity-80"/>}
                                        </div>
                                    );
                                })}
                             </div>
                        </div>
                    );
                })}
             </div>
        </div>
    );
};

const RecordsView = () => {
    const weeklyData = weeklyRecords[0].weekly_awards[0], seasonData = seasonRecords[0];
    const ICON_MAP: Record<string, React.ReactNode> = { "🏆 Mejor Equipo": <Trophy size={20} strokeWidth={2} />, "🏆 Equipo mayor puntaje": <Trophy size={20} strokeWidth={2} />, "🏆 Mayor Puntaje Semana": <Crown size={20} strokeWidth={2} />, "🏆 Líder Puntaje Semanal (Veces)": <Crown size={20} strokeWidth={2} />, "💀 Peor Equipo": <Skull size={20} strokeWidth={2} />, "💀 Equipo menor puntaje": <Skull size={20} strokeWidth={2} />, "💀 Menor Puntaje Semana": <AlertTriangle size={20} strokeWidth={2} />, "💀 Líder Peor Puntaje (Veces)": <Ghost size={20} strokeWidth={2} />, "🟢 Mayor Paliza (W)": <Swords size={20} strokeWidth={2} />, "🟢 Mayor Paliza en una semana": <Swords size={20} strokeWidth={2} />, "🔴 Mayor Paliza (L)": <ShieldAlert size={20} strokeWidth={2} />, "🔴 Más Apariciones Paliza": <Shield size={20} strokeWidth={2} />, "🟢 Match Parejo (W)": <Scale size={20} strokeWidth={2} />, "🔴 Match Parejo (L)": <X size={20} strokeWidth={2} />, "🔴 Match Mas Cerrado": <ShieldAlert size={20} strokeWidth={2} />, "🔴 Más Matches Cerrados": <Scale size={20} strokeWidth={2} />, "🟢 Mejor Jornada Equipo": <Calendar size={20} strokeWidth={2} />, "🟢 Mayor Puntaje Jornada": <Flame size={20} strokeWidth={2} />, "🟢 Líder Mejor Jornada (Veces)": <Calendar size={20} strokeWidth={2} />, "🌟 MVP Semanal": <Star size={20} strokeWidth={2} />, "🌟 Mayor Puntaje Jugador (Semana)": <Star size={20} strokeWidth={2} />, "🌟 MVP Semanal (Veces)": <Medal size={20} strokeWidth={2} />, "🟢 MVP Jornada": <Flame size={20} strokeWidth={2} />, "🌟 Mayor Puntaje Jugador (Jornada)": <Star size={20} strokeWidth={2} />, "🟢 MVP Jornada (Veces)": <Zap size={20} strokeWidth={2} />, "🟢 Mejor PF-PC": <TrendingUp size={20} strokeWidth={2} />, "🔴 Peor PF-PC": <TrendingDown size={20} strokeWidth={2} /> };
    const styles = { gold: { bg: "bg-yellow-500/10", border: "border-yellow-500/20", text: "text-yellow-500", iconBg: "bg-yellow-500/20", iconBorder: "border-yellow-500/50" }, red: { bg: "bg-red-500/10", border: "border-red-500/20", text: "text-red-500", iconBg: "bg-red-500/20", iconBorder: "border-red-500/50" }, green: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-500", iconBg: "bg-emerald-500/20", iconBorder: "border-emerald-500/50" } };
    const renderCard = (title: string, item: any, colorType: 'gold' | 'red' | 'green', isPlayer = false, isMatchRecord = false) => {
        const currentStyle = styles[colorType], Icon = ICON_MAP[title] || <Trophy size={20}/>, cleanTitle = title.replace(/^[\p{Emoji}\s]+/u, ''), name = isPlayer ? item.player : item.team, subtext = isPlayer ? `(${item.team})` : null, value = item.value || item.margin, countSeason = item.count_season, secondStatLabel = isMatchRecord ? "Récord" : "Cant. Hist", secondStatValue = isMatchRecord ? item.record : item.count_historic;
        return (
            <div className={`p-4 rounded-2xl border ${currentStyle.bg} ${currentStyle.border} flex flex-col justify-between h-full hover:bg-opacity-20 transition-all duration-300 ease-out hover:scale-[1.03] hover:z-10 hover:shadow-xl active:scale-[0.98]`}>
                <div className="flex items-start"><div className={`w-10 h-10 rounded-full flex items-center justify-center border ${currentStyle.iconBg} ${currentStyle.iconBorder} ${currentStyle.text} mr-3 shrink-0`}>{Icon}</div><div className="flex-1 min-w-0"><div className="text-[10px] uppercase tracking-widest opacity-70 font-bold mb-1 truncate">{cleanTitle}</div><div className={`text-sm md:text-base font-black leading-tight uppercase truncate text-white`}>{name}</div>{subtext && <span className="block text-[10px] opacity-80 font-mono mt-0.5 text-slate-300">{subtext}</span>}</div></div>
                <div className={`mt-4 ${currentStyle.text}`}><div className="text-3xl font-black mb-2">{value}</div><div className="flex items-center justify-between text-[9px] font-mono border-t border-white/5 pt-2 opacity-80 text-white/70"><span>Temp: <strong className="text-white">{countSeason}</strong></span><span>{secondStatLabel}: <strong className="text-white">{secondStatValue}</strong></span></div></div>
            </div>
        );
    };
    const renderSeasonCard = (title: string, item: any, colorType: 'gold' | 'red' | 'green', type: 'simple' | 'versus' | 'list' | 'player') => {
        const currentStyle = styles[colorType], Icon = ICON_MAP[title] || <Trophy size={20}/>, cleanTitle = title.replace(/^[\p{Emoji}\s]+/u, '');
        let nameDisplay, subtextDisplay = null, rawValue = item.value ?? item.diff ?? item.count, valueDisplay = typeof item.count !== 'undefined' ? item.count : typeof rawValue === 'number' ? rawValue.toFixed(1) : rawValue;
        if (type === 'versus') nameDisplay = `${item.winner} vs ${item.loser}`;
        else if (type === 'list') { const list = item.holders || item.teams || []; if (item.holders) { nameDisplay = list.map((h: any) => h.player).join(' / '); subtextDisplay = list.map((h: any) => h.team).join(' / '); } else nameDisplay = list.join(' / '); }
        else if (type === 'player') { nameDisplay = item.player; subtextDisplay = `(${item.team})`; }
        else nameDisplay = item.team || (item.teams ? item.teams[0] : "");
        return (
            <div className={`p-4 rounded-2xl border ${currentStyle.bg} ${currentStyle.border} flex flex-col justify-between h-full hover:bg-opacity-20 transition-all duration-300 ease-out hover:scale-[1.03] hover:z-10 hover:shadow-xl active:scale-[0.98]`}>
                <div className="flex items-start"><div className={`w-10 h-10 rounded-full flex items-center justify-center border ${currentStyle.iconBg} ${currentStyle.iconBorder} ${currentStyle.text} mr-3 shrink-0`}>{Icon}</div><div className="flex-1 min-w-0"><div className="text-[10px] uppercase tracking-widest opacity-70 font-bold mb-1 truncate" title={cleanTitle}>{cleanTitle}</div><div className={`text-sm md:text-lg font-black leading-tight uppercase text-white break-words`}>{nameDisplay}</div>{subtextDisplay && <span className="block text-[10px] opacity-80 font-mono mt-0.5 text-slate-300 truncate">{subtextDisplay}</span>}</div></div>
                <div className={`mt-4 ${currentStyle.text}`}><div className="text-3xl font-black mb-2">{valueDisplay}</div></div>
            </div>
        );
    };
    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
            <div className="mb-6 pt-2 border-b border-white/10 pb-4"><h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-1">Weekly Hall of Fame</h2><span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Semana {weeklyData.week}</span></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {renderCard("🏆 Mejor Equipo", weeklyData.best_team, "gold")}{renderCard("💀 Peor Equipo", weeklyData.worst_team, "red")}{renderCard("🟢 Mayor Paliza (W)", weeklyData.biggest_blowout.winner, "green", false, true)}{renderCard("🔴 Mayor Paliza (L)", weeklyData.biggest_blowout.loser, "red", false, true)}{renderCard("🟢 Match Parejo (W)", weeklyData.tightest_match.winner, "green", false, true)}{renderCard("🔴 Match Parejo (L)", weeklyData.tightest_match.loser, "red", false, true)}{renderCard("🟢 Mejor Jornada Equipo", weeklyData.best_team_day, "green")}{renderCard("🌟 MVP Semanal", weeklyData.best_player_week, "gold", true)}{renderCard("🟢 MVP Jornada", weeklyData.best_player_day, "green", true)}
            </div>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-12"></div>
            <div className="mb-6 pt-2 border-b border-white/10 pb-4"><h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter mb-1">Season Hall of Fame</h2><span className="text-xs font-mono text-amber-400 uppercase tracking-widest">Récords de Temporada</span></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {renderSeasonCard("🏆 Equipo mayor puntaje", seasonData.team_stats.highest_total_score, "gold", "simple")}{renderSeasonCard("💀 Equipo menor puntaje", seasonData.team_stats.lowest_total_score, "red", "simple")}{renderSeasonCard("🟢 Mejor PF-PC", seasonData.team_stats.best_differential, "green", "simple")}{renderSeasonCard("🔴 Peor PF-PC", seasonData.team_stats.worst_differential, "red", "simple")}{renderSeasonCard("🏆 Mayor Puntaje Semana", seasonData.team_stats.highest_weekly_score, "gold", "simple")}{renderSeasonCard("💀 Menor Puntaje Semana", seasonData.team_stats.lowest_weekly_score, "red", "simple")}{renderSeasonCard("🟢 Mayor Puntaje Jornada", seasonData.team_stats.highest_daily_score, "green", "simple")}{renderSeasonCard("🟢 Mayor Paliza en una semana", seasonData.team_stats.biggest_blowout, "green", "versus")}{renderSeasonCard("🔴 Match Mas Cerrado", seasonData.team_stats.tightest_match, "red", "versus")}{renderSeasonCard("🌟 Mayor Puntaje Jugador (Semana)", seasonData.player_stats.highest_weekly_score, "gold", "player")}{renderSeasonCard("🌟 Mayor Puntaje Jugador (Jornada)", seasonData.player_stats.highest_daily_score, "gold", "list")}{renderSeasonCard("🌟 MVP Semanal (Veces)", seasonData.player_stats.most_times_player_week, "gold", "player")}{renderSeasonCard("🟢 MVP Jornada (Veces)", seasonData.player_stats.most_times_player_day, "green", "player")}{renderSeasonCard("🏆 Líder Puntaje Semanal (Veces)", seasonData.leaderboards.most_times_weekly_leader, "gold", "list")}{renderSeasonCard("💀 Líder Peor Puntaje (Veces)", seasonData.leaderboards.most_times_weekly_lowest, "red", "simple")}{renderSeasonCard("🟢 Líder Mejor Jornada (Veces)", seasonData.leaderboards.most_times_daily_leader, "green", "simple")}{renderSeasonCard("🔴 Más Apariciones Paliza", seasonData.leaderboards.most_blowout_appearances, "red", "list")}{renderSeasonCard("🔴 Más Matches Cerrados", seasonData.leaderboards.most_tight_match_appearances, "red", "simple")}
            </div>
        </div>
    );
}

const AwardsView = ({ onSelectAward }: { onSelectAward: (a: Award) => void }) => {
    /**
     * ALGORITMO DE RECIENCIA PARA PREMIOS (Orden 1)
     * Determina el último registro completo basándose en la jerarquía day > matchup/week > date
     */
    const getLastWinnerObject = (data: any[]) => {
        if (!data || data.length === 0) return null;
        const sorted = [...data].sort((a, b) => {
            const dayA = a.day ?? -1;
            const dayB = b.day ?? -1;
            if (dayA !== dayB) return dayB - dayA;

            const wA = a.matchup ?? a.matchup_start ?? a.week ?? -1;
            const wB = b.matchup ?? b.matchup_start ?? b.week ?? -1;
            if (wA !== wB) return wB - wA;

            return parseDateValue(b.date) - parseDateValue(a.date);
        });
        return sorted[0];
    };

    const getLatestWinnerInfo = (id: number) => {
        let latestRecord: any = null;
        let achievementStat = "";

        switch(id) {
            case 1: case 2: case 3: {
                const min = id === 1 ? 5 : id === 2 ? 10 : 19;
                const max = id === 1 ? 9 : id === 2 ? 18 : 19;
                const candidates = streaksdata[0].streaks_data.teams.flatMap(t => 
                    t.streaks.filter(s => s.type === 'win' && s.count >= min && s.count <= max)
                        .map(s => ({ ...s, team_name: t.team_name, week: Math.max(...s.details.map(d => d.week)) }))
                );
                latestRecord = getLastWinnerObject(candidates);
                if(latestRecord) achievementStat = `${latestRecord.count} VICTORIAS`;
            } break;
            case 5: latestRecord = getLastWinnerObject(pistonstwothousandfour[0]); if(latestRecord) achievementStat = `${latestRecord.winner.score} FPTS`; break;
            case 34: latestRecord = getLastWinnerObject(dwadeData[0]); if(latestRecord) achievementStat = `${latestRecord.blocks} BLK`; break;
            case 20: latestRecord = getLastWinnerObject(El_buitre_oro[0]); if(latestRecord) achievementStat = latestRecord.stats_full; break;
            case 19: latestRecord = getLastWinnerObject(El_buitre_plata[0]); if(latestRecord) achievementStat = latestRecord.stats_summary; break;
            case 42: case 43: case 44: {
                const min = id === 42 ? 3 : id === 43 ? 5 : 10;
                const max = id === 42 ? 4 : id === 43 ? 9 : 99;
                latestRecord = getLastWinnerObject(elrompechasbop[0].filter(r => r.streak_broken >= min && r.streak_broken <= max));
                if(latestRecord) achievementStat = `RACHA DE ${latestRecord.streak_broken} VICTORIAS`;
            } break;
            case 25: latestRecord = getLastWinnerObject(Final_de_fotografia[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
            case 24: latestRecord = getLastWinnerObject(sangreFriaData[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
            case 36: latestRecord = getLastWinnerObject(LA_GRAN_MURALLA[0]); if(latestRecord) achievementStat = `${latestRecord.blocks} BLK`; break;
            case 40: latestRecord = getLastWinnerObject(magicData[0]); if(latestRecord) achievementStat = `${latestRecord.total_assists} AST`; break;
            case 35: latestRecord = getLastWinnerObject(piersData[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
            case 41: latestRecord = getLastWinnerObject(pipData[0]); if(latestRecord) achievementStat = latestRecord.main_stats; break;
            case 13: {
                const flatten = pulmondeacero[0].map(weekReg => {
                    const topStat = weekReg.stats.find(s => s.rank === 1);
                    return topStat ? { ...topStat, week: weekReg.week } : null;
                }).filter(Boolean);
                latestRecord = getLastWinnerObject(flatten);
                if(latestRecord) achievementStat = `${latestRecord.minutes} MIN`;
            } break;
            case 4: latestRecord = getLastWinnerObject(reydelacolina[0]); if(latestRecord) achievementStat = `RÉCORD ${latestRecord.record}`; break;
            case 22: latestRecord = getLastWinnerObject(Sobre_la_chicharra[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
            case 31: latestRecord = getLastWinnerObject(theDreamData[0]); if(latestRecord) achievementStat = latestRecord.extra_stats || `${latestRecord.steals} STL / ${latestRecord.blocks} BLK`; break;
            case 33: latestRecord = getLastWinnerObject(theBigFundamentalData[0]); if(latestRecord) achievementStat = `${latestRecord.turnovers} TO`; break;
            case 37: latestRecord = getLastWinnerObject(dirtyData[0]); if(latestRecord) achievementStat = `${latestRecord.points} PTS`; break;
            case 38: latestRecord = getLastWinnerObject(theSkyHookData[0]); if(latestRecord) achievementStat = `${latestRecord.total_real_points} PTS`; break;
            case 32: latestRecord = getLastWinnerObject(larryLegendData[0]); if(latestRecord) achievementStat = `${latestRecord.score.toFixed(1)} FPTS`; break;
            case 30: latestRecord = getLastWinnerObject(supermanData[0].weekly_rebound_analysis); if(latestRecord) achievementStat = `${latestRecord.total_rebounds} REB`; break;
            case 45: case 46: case 47: {
                const min = id === 45 ? 3 : id === 46 ? 5 : 10;
                const max = id === 45 ? 4 : id === 46 ? 9 : 99;
                latestRecord = getLastWinnerObject(rebelionData[0].streak_breakers_from_bottom.filter(e => e.loser.streak_broken >= min && e.loser.streak_broken <= max));
                if(latestRecord) achievementStat = `CORTÓ RACHA DE ${latestRecord.loser.streak_broken}`;
            } break;
            case 58: latestRecord = getLastWinnerObject(benchRegretData[0].flatMap(entry => entry.incidents.filter(inc => inc.severity.toLowerCase() === 'critical').map(inc => ({ ...inc, team: entry.team })))); if(latestRecord) achievementStat = `${Number(latestRecord.lost_points).toFixed(1)} FPTS PERDIDOS`; break;
            case 50: latestRecord = getLastWinnerObject(albanilData[0]); if(latestRecord) achievementStat = `${Number(latestRecord.score).toFixed(1)} FPTS`; break;
            case 52: case 53: {
                const min = id === 52 ? 3 : 5;
                const max = id === 52 ? 4 : 99;
                latestRecord = getLastWinnerObject(rachaData[0].filter(r => r.count >= min && r.count <= max));
                if(latestRecord) achievementStat = `${latestRecord.count} DERROTAS`;
            } break;
            case 62: latestRecord = getLastWinnerObject(silbatosData[0]); if(latestRecord) achievementStat = `${latestRecord.total_fouls} FALTAS`; break;
            case 61: latestRecord = getLastWinnerObject(cardioData[0]); if(latestRecord) achievementStat = `${Number(latestRecord.fpts).toFixed(1)} FPTS EN ${latestRecord.minutes} MIN`; break;
            case 55: latestRecord = getLastWinnerObject(sacoBoxeoData[0]); if(latestRecord) achievementStat = `${Math.abs(Number(latestRecord.differential)).toFixed(1)} FPTS DE DIF`; break;
            case 59: latestRecord = getLastWinnerObject(butterfingersData[0]); if(latestRecord) achievementStat = `${latestRecord.turnovers} TO`; break;
            case 48: case 49: {
                const isAbusador = id === 48;
                latestRecord = abusadorytirano.find(r => isAbusador ? (r.titles_count >= 3 && r.titles_count <= 4) : r.titles_count >= 5);
                if(latestRecord) achievementStat = `${latestRecord.titles_count} TÍTULOS`;
            } break;
            case 16: {
                const sortedDipper = [...dipperData].sort((a, b) => b.day - a.day);
                const bestDipper = sortedDipper[0];
                if(bestDipper) {
                    // IDENTIFICACIÓN GLOBAL DE EQUIPO (Orden 1 - Arreglo)
                    let ownerTeam = "Waiver";
                    for (const t of fantasyPlayerDB.teams) {
                        if (t.players.some(p => p.name === bestDipper.player)) {
                            ownerTeam = t.team_name;
                            break;
                        }
                    }
                    latestRecord = { ...bestDipper, team_name: ownerTeam };
                    // FORMATO REGISTRO FPTS con precisión de 2 decimales (Orden 3 - Arreglo)
                    achievementStat = `CON ${bestDipper.fpts.toFixed(2)} FPTS`; 
                }
            } break;
        }

        if (latestRecord) {
            const teamName = latestRecord.team_name || latestRecord.team || latestRecord.victim || latestRecord.winner?.team || latestRecord.sunday_winner || latestRecord.winner || latestRecord.leader_team || "";
            const norm = normalizeDisplay(teamName);
            const team = teamsData.find(t => normalizeDisplay(t.name) === norm);
            return { 
                full: norm, 
                abbr: TEAM_ABBR[norm] || "", 
                color: team?.color || "#fff", // MAPEO DE COLOR DE EQUIPO (Orden 2 - Arreglo)
                stat: achievementStat, 
                originalRecord: latestRecord 
            };
        }
        return { full: "", abbr: "", color: "#475569", stat: "", originalRecord: null };
    }

    const categories = [
        { title: "Rachas y Dominio", icon: <Flame className="text-orange-500" size={24} />, ids: [1, 2, 3, 36, 4, 6, 48, 49], borderStyle: "border-orange-500/10" },
        { title: "Líderes Estadísticos", icon: <BarChart3 className="text-indigo-400" size={24} />, ids: [16, 32, 30, 41, 19, 20, 23, 39, 38, 40, 14, 15, 8, 9, 10, 11, 12, 13, 18, 21], borderStyle: "border-indigo-500/10" },
        { title: "Hazañas y Batallas", icon: <SwordsIcon className="text-emerald-400" size={24} />, ids: [45, 46, 47, 25, 22, 24, 42, 43, 44, 29, 26, 27, 28], borderStyle: "border-emerald-500/10" },
        { title: "Legado y Leyendas", icon: <History className="text-amber-500" size={24} />, ids: [5, 34, 17, 35, 31, 33, 37], borderStyle: "border-amber-500/10" },
        { title: "El Muro de la Vergüenza", icon: <Skull className="text-red-500" size={24} />, ids: [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63], isShame: true, borderStyle: "border-red-500/10" }
    ];

    return (
        <div className="fade-in-up pb-32 md:pb-24 px-1 md:px-2">
            <h2 className="text-2xl md:text-4xl font-black text-white italic uppercase tracking-tighter mb-10 pt-2 flex items-center border-b border-white/10 pb-6">
                <Medal className="mr-4 text-indigo-500" size={32} /> Galería de Premios
            </h2>

            {categories.map((cat, idx) => (
                <div key={idx} className="mb-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
                        <div className="flex items-center space-x-3">
                            <div className="p-2.5 bg-slate-900 rounded-xl border border-white/5 shadow-lg">
                                {cat.icon}
                            </div>
                            <div>
                                <h3 className={`text-xl md:text-2xl font-black italic uppercase tracking-tighter leading-none ${cat.isShame ? 'text-red-500' : 'text-white'}`}>
                                    {cat.title}
                                </h3>
                            </div>
                        </div>
                        <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-white/10 to-transparent mx-6 mb-2"></div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                        {awardsData.filter(a => cat.ids.includes(a.id)).map((award) => {
                            const winnerInfo = getLatestWinnerInfo(award.id);
                            return (
                                <div 
                                    key={award.id} 
                                    onClick={() => onSelectAward(award)} 
                                    className={`p-4 md:p-6 rounded-2xl border flex flex-col items-center text-center cursor-pointer transition-all duration-300 ease-out group relative overflow-hidden active:scale-95 hover:scale-105 hover:z-10 hover:shadow-xl ${cat.isShame ? 'bg-red-950/20 border-red-900/30 hover:border-red-500/50 hover:shadow-red-500/10' : 'bg-[#0f172a] border-white/5 hover:bg-white/5 hover:border-indigo-500/50 hover:shadow-indigo-500/10'}`}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-b opacity-0 group-hover:opacity-100 transition-opacity ${cat.isShame ? 'from-red-900/20 to-transparent' : 'from-indigo-500/5 to-transparent'}`}></div>
                                    
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300">
                                        <div className={`p-1.5 rounded-full backdrop-blur-md border ${cat.isShame ? 'bg-red-600/20 border-red-500/30 text-red-400' : 'bg-indigo-600/20 border-indigo-500/30 text-indigo-400'}`}>
                                            <Search size={12} />
                                        </div>
                                    </div>

                                    <div className="relative w-16 h-16 md:w-20 md:h-20 mb-3 md:mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                        <img src={award.img} alt={award.name} className="w-full h-full object-contain drop-shadow-xl" />
                                    </div>
                                    
                                    <div className={`text-[10px] md:text-[11px] font-black uppercase leading-tight relative z-10 min-h-[2.5em] flex items-center justify-center ${cat.isShame ? 'text-red-200' : 'text-white'}`}>
                                        {award.name}
                                    </div>

                                    <div className="mt-2 text-[8px] text-slate-500 font-medium uppercase tracking-tight leading-relaxed line-clamp-2 min-h-[2.4em] px-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                        {award.desc}
                                    </div>
                                    
                                    <div className="mt-3 pt-2 border-t border-white/5 w-full relative z-10 space-y-0.5">
                                        <div className="text-[7px] font-black uppercase tracking-widest opacity-40 text-slate-400">
                                            {cat.isShame ? "Último en el Muro" : "Último Ganador"}
                                        </div>
                                        <div className="flex flex-col">
                                            <span 
                                                className="text-[9px] font-black italic tracking-tight truncate w-full" 
                                                style={{ color: winnerInfo.color }}
                                            >
                                                {winnerInfo.full || "--"}
                                            </span>
                                            {winnerInfo.stat && (
                                                <span className="text-[8px] font-mono font-bold text-white/60 uppercase">
                                                    {winnerInfo.stat}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

const LogoutOverlay = () => (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black animate-fade-in duration-1000">
        <style>{`@keyframes tv-off { 0% { transform: scale(1, 1); opacity: 1; filter: brightness(1); } 40% { transform: scale(1, 0.002); opacity: 1; filter: brightness(3); } 70% { transform: scale(0, 0.002); opacity: 1; filter: brightness(50); } 100% { transform: scale(0, 0); opacity: 0; } } .tv-off-effect { animation: tv-off 0.6s cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards; }`}</style>
        <div className="text-center p-8 animate-zoom-in delay-500"><div className="flex justify-center mb-6"><div className="relative"><div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-40 rounded-full animate-pulse"></div><Smile size={80} className="text-white relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" strokeWidth={1.5}/></div></div><h2 className="text-2xl font-light text-white tracking-widest mb-2 font-display uppercase tracking-widest mb-2">Hasta Pronto</h2><p className="text-sm text-slate-400 font-light max-w-md mx-auto leading-relaxed">Espero hayas tenido buena experiencia, buena suerte esta semana y no dudes en volver cuando quieras!</p></div>
    </div>
);

const Background = () => (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px] animate-pulse delay-700"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[100px] animate-pulse delay-300"></div>
    </div>
);

const AwardDetailModal = ({ award, onClose }: { award: Award, onClose: () => void }) => {
    const isShame = award.id >= 50;
    const isRebellion = award.name.includes("Rebelión de los Humildes");
    const isRomperachas = award.name.includes("El Romperachas");
    const isAbuseAward = award.id === 48 || award.id === 49;
    const isDipperAward = award.id === 16;
    
    useEffect(() => {
        const originalStyle = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = originalStyle;
        };
    }, []);

    const getLastWinnerObject = (data: any[]) => {
        if (!data || data.length === 0) return null;
        const sorted = [...data].sort((a, b) => {
            const dayA = a.day ?? -1;
            const dayB = b.day ?? -1;
            if (dayA !== dayB) return dayB - dayA;
            const wA = a.matchup ?? a.matchup_start ?? a.week ?? -1;
            const wB = b.matchup ?? b.matchup_start ?? b.week ?? -1;
            if (wA !== wB) return wB - wA;
            return parseDateValue(b.date) - parseDateValue(a.date);
        });
        return sorted[0];
    };

    const getWinnerWithDetail = () => {
        let latestRecord: any = null;
        let achievementStat = "";
        let streakVictims: { opponent: string, week: any }[] = [];
        let supermanContributors: string[] = [];
        let isMatchupAward = false;
        
        let rebellionInfo: { rachaCortada: string, winnerRank: string, victimSuperior: string, matchupHazaña: string } | null = null;
        let romperachasInfo: { winnerLabel: string, rachaCortada: string, victimLabel: string, matchupLabel: string } | null = null;
        let abuseInfo: { teamName: string, count: number, history: any[] } | null = null;
        let dipperInfo: { teamName: string, playerName: string, day: number, fpts: number, statsDetail: string, negatives: string, color: string } | null = null;

        if (isDipperAward) {
            const sortedDipper = [...dipperData].sort((a, b) => b.day - a.day);
            latestRecord = sortedDipper[0];
            if (latestRecord) {
                let ownerTeam = "Waiver";
                let teamColor = "#fff";
                for (const t of fantasyPlayerDB.teams) {
                    if (t.players.some(p => p.name === latestRecord.player)) {
                        ownerTeam = t.team_name;
                        const meta = teamsData.find(tm => normalizeDisplay(tm.name) === normalizeDisplay(ownerTeam));
                        teamColor = meta?.color || "#fff";
                        break;
                    }
                }

                dipperInfo = {
                    teamName: ownerTeam,
                    playerName: latestRecord.player,
                    day: latestRecord.day,
                    fpts: latestRecord.fpts,
                    statsDetail: latestRecord.stats_detail,
                    negatives: latestRecord.negatives,
                    color: teamColor
                };
                achievementStat = `CON ${latestRecord.fpts.toFixed(2)} FPTS`;
            }
        }
        else if (isAbuseAward) {
            const isAbusador = award.id === 48;
            latestRecord = abusadorytirano.find(r => isAbusador ? (r.titles_count >= 3 && r.titles_count <= 4) : r.titles_count >= 5);
            if (latestRecord) {
                abuseInfo = {
                    teamName: latestRecord.team_name,
                    count: latestRecord.titles_count,
                    history: [...latestRecord.blowouts].sort((a, b) => b.week - a.week)
                };
                achievementStat = `${latestRecord.titles_count} TÍTULOS`;
            }
        }
        else if (isRebellion) {
            const minStreak = award.id === 45 ? 3 : award.id === 46 ? 5 : 10;
            const maxStreak = award.id === 45 ? 4 : award.id === 46 ? 9 : 99;
            latestRecord = getLastWinnerObject(rebelionData[0].streak_breakers_from_bottom.filter(e => e.loser.streak_broken >= minStreak && e.loser.streak_broken <= maxStreak));
            
            if (latestRecord) {
                rebellionInfo = {
                    rachaCortada: `RACHA CORTADA: ${latestRecord.loser.streak_broken} VICTORIAS SEGUIDAS`,
                    winnerRank: `${latestRecord.winner.rank}`,
                    victimSuperior: `${normalizeDisplay(latestRecord.loser.team)}`,
                    matchupHazaña: `LOGRADO EN: MATCHUP ${latestRecord.matchup}`
                };
                achievementStat = `CORTÓ RACHA DE ${latestRecord.loser.streak_broken}`;
            }
        } 
        else if (isRomperachas) {
            const minStreak = award.id === 42 ? 3 : award.id === 43 ? 5 : 10;
            const maxStreak = award.id === 42 ? 4 : award.id === 43 ? 9 : 99;
            latestRecord = getLastWinnerObject(elrompechasbop[0].filter(r => r.streak_broken >= minStreak && r.streak_broken <= maxStreak));
            
            if (latestRecord) {
                romperachasInfo = {
                    winnerLabel: `ÚLTIMO GANADOR: ${normalizeDisplay(latestRecord.winner)}`,
                    rachaCortada: `RACHA CORTADA: ${latestRecord.streak_broken} VICTORIAS SEGUIDAS`,
                    victimLabel: `VÍCTIMA: ${normalizeDisplay(latestRecord.loser)}`,
                    matchupLabel: `LOGRADO EN: MATCHUP ${latestRecord.week}`
                };
                achievementStat = `RACHA DE ${latestRecord.streak_broken} VICTORIAS`;
            }
        }
        else {
            switch(award.id) {
                case 1: case 2: case 3: {
                    const min = award.id === 1 ? 5 : award.id === 2 ? 10 : 19;
                    const max = award.id === 1 ? 9 : award.id === 2 ? 18 : 19;
                    const candidates = streaksdata[0].streaks_data.teams.flatMap(t => 
                        t.streaks.filter(s => s.type === 'win' && s.count >= min && s.count <= max)
                            .map(s => ({ ...s, team_name: t.team_name, week: Math.max(...s.details.map(d => d.week)) }))
                    );
                    latestRecord = getLastWinnerObject(candidates);
                    if(latestRecord) {
                        achievementStat = `${latestRecord.count} VICTORIAS`;
                        streakVictims = latestRecord.details.map((d: any) => ({
                            opponent: normalizeDisplay(d.opponent),
                            week: d.week
                        }));
                    }
                } break;
                case 5: latestRecord = getLastWinnerObject(pistonstwothousandfour[0]); if(latestRecord) achievementStat = `${latestRecord.winner.score} FPTS`; break;
                case 34: latestRecord = getLastWinnerObject(dwadeData[0]); if(latestRecord) achievementStat = `${latestRecord.blocks} BLK`; break;
                case 20: latestRecord = getLastWinnerObject(El_buitre_oro[0]); if(latestRecord) achievementStat = latestRecord.stats_full; break;
                case 19: latestRecord = getLastWinnerObject(El_buitre_plata[0]); if(latestRecord) achievementStat = latestRecord.stats_summary; break;
                case 25: 
                    latestRecord = getLastWinnerObject(Final_de_fotografia[0]); 
                    if(latestRecord) {
                        achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`;
                        isMatchupAward = true;
                    }
                    break;
                case 24: latestRecord = getLastWinnerObject(sangreFriaData[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
                case 36: latestRecord = getLastWinnerObject(LA_GRAN_MURALLA[0]); if(latestRecord) achievementStat = `${latestRecord.blocks} BLK`; break;
                case 40: latestRecord = getLastWinnerObject(magicData[0]); if(latestRecord) achievementStat = `${latestRecord.total_assists} AST`; break;
                case 35: latestRecord = getLastWinnerObject(piersData[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
                case 41: latestRecord = getLastWinnerObject(pipData[0]); if(latestRecord) achievementStat = latestRecord.main_stats; break;
                case 13: {
                    const flatten = pulmondeacero[0].map(weekReg => {
                        const topStat = weekReg.stats.find(s => s.rank === 1);
                        return topStat ? { ...topStat, week: weekReg.week } : null;
                    }).filter(Boolean);
                    latestRecord = getLastWinnerObject(flatten);
                    if(latestRecord) achievementStat = `${latestRecord.minutes} MIN`;
                } break;
                case 4: latestRecord = getLastWinnerObject(reydelacolina[0]); if(latestRecord) achievementStat = `RÉCORD ${latestRecord.record}`; break;
                case 22: latestRecord = getLastWinnerObject(Sobre_la_chicharra[0]); if(latestRecord) achievementStat = `${latestRecord.diff.toFixed(1)} FPTS DE DIF`; break;
                case 31: latestRecord = getLastWinnerObject(theDreamData[0]); if(latestRecord) achievementStat = latestRecord.extra_stats || `${latestRecord.steals} STL / ${latestRecord.blocks} BLK`; break;
                case 33: latestRecord = getLastWinnerObject(theBigFundamentalData[0]); if(latestRecord) achievementStat = `${latestRecord.turnovers} TO`; break;
                case 37: latestRecord = getLastWinnerObject(dirtyData[0]); if(latestRecord) achievementStat = `${latestRecord.points} PTS`; break;
                case 38: latestRecord = getLastWinnerObject(theSkyHookData[0]); if(latestRecord) achievementStat = `${latestRecord.total_real_points} PTS`; break;
                case 32: latestRecord = getLastWinnerObject(larryLegendData[0]); if(latestRecord) achievementStat = `${latestRecord.score.toFixed(1)} FPTS`; break;
                case 30: 
                    latestRecord = getLastWinnerObject(supermanData[0].weekly_rebound_analysis); 
                    if(latestRecord) {
                        achievementStat = `${latestRecord.total_rebounds} REB`; 
                        if (latestRecord.top_players) {
                            supermanContributors = [...latestRecord.top_players]
                                .sort((a, b) => b.rebounds - a.rebounds)
                                .slice(0, 3)
                                .map(p => `APORTE CLAVE: ${p.name} (${p.rebounds} REB)`);
                        }
                    }
                    break;
                case 58: latestRecord = getLastWinnerObject(benchRegretData[0].flatMap(entry => entry.incidents.filter(inc => inc.severity.toLowerCase() === 'critical').map(inc => ({ ...inc, team: entry.team })))); if(latestRecord) achievementStat = `${Number(latestRecord.lost_points).toFixed(1)} FPTS PERDIDOS`; break;
                case 50: latestRecord = getLastWinnerObject(albanilData[0]); if(latestRecord) achievementStat = `${Number(latestRecord.score).toFixed(1)} FPTS`; break;
                case 62: latestRecord = getLastWinnerObject(silbatosData[0]); if(latestRecord) achievementStat = `${latestRecord.total_fouls} FALTAS`; break;
                case 61: latestRecord = getLastWinnerObject(cardioData[0]); if(latestRecord) achievementStat = `${Number(latestRecord.fpts).toFixed(1)} FPTS EN ${latestRecord.minutes} MIN`; break;
                case 55: latestRecord = getLastWinnerObject(sacoBoxeoData[0]); if(latestRecord) achievementStat = `${Math.abs(Number(latestRecord.differential)).toFixed(1)} FPTS DE DIF`; break;
                case 59: latestRecord = getLastWinnerObject(butterfingersData[0]); if(latestRecord) achievementStat = `${latestRecord.turnovers} TO`; break;
            }
        }

        if (latestRecord) {
            const teamName = latestRecord.team_name || latestRecord.team || latestRecord.victim || latestRecord.winner?.team || latestRecord.sunday_winner || latestRecord.winner || latestRecord.leader_team || "";
            const norm = normalizeDisplay(typeof teamName === 'string' ? teamName : teamName.team || "");
            const team = teamsData.find(t => normalizeDisplay(t.name) === norm);
            
            let displayFull = norm;
            if (isMatchupAward) {
                displayFull = `${normalizeDisplay(latestRecord.winner)} VS ${normalizeDisplay(latestRecord.loser)}`;
            }

            const isPlural = isMatchupAward || Array.isArray(latestRecord.teams) || 
                             Array.isArray(latestRecord.holders) || 
                             (typeof teamName === 'string' && (teamName.includes(' / ') || teamName.includes(' y ')));

            let victim = latestRecord.opponent || latestRecord.loser || latestRecord.defeated_leader?.team || latestRecord.victim;
            if (typeof victim === 'object' && victim !== null) {
                victim = victim.team || victim.name;
            }
            if (!victim) {
                victim = getOpponentCrossReference(norm, latestRecord.week || latestRecord.matchup || latestRecord.matchup_start);
            }
            
            const protagonists = latestRecord.players || latestRecord.player || (latestRecord.top_players ? latestRecord.top_players.map((p: any) => p.name) : null);

            return { 
                full: displayFull, 
                color: team?.color || "#fff", 
                stat: achievementStat, 
                originalRecord: latestRecord,
                isPlural,
                isMatchupAward,
                victim: (victim && normalizeDisplay(typeof victim === 'string' ? victim : "") !== norm) ? normalizeDisplay(typeof victim === 'string' ? victim : "") : null,
                protagonists: Array.isArray(protagonists) ? protagonists.join(', ') : protagonists,
                streakVictims,
                supermanContributors,
                rebellionInfo,
                romperachasInfo,
                abuseInfo,
                dipperInfo
            };
        }
        return null;
    };

    const winnerData = getWinnerWithDetail();

    return (
        <ModalWrapper onClose={onClose}>
            <div className="relative h-full flex flex-col bg-[#01030d] text-white overflow-y-auto max-h-[100vh] overscroll-contain custom-scrollbar">
                <button 
                    onClick={onClose} 
                    className="absolute top-6 right-6 p-4 rounded-full bg-black/60 hover:bg-black text-white z-[120] transition-all border border-white/10 shadow-2xl active:scale-90"
                    aria-label="Cerrar vista ampliada"
                >
                    <X size={32} />
                </button>

                <div className={`relative flex-1 flex flex-col items-center p-8 text-center space-y-12 pb-24 ${isShame ? 'bg-red-950/10' : 'bg-indigo-950/10'}`}>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#01030d]/80 to-[#01030d]"></div>
                    
                    <div className="relative z-10 w-full max-w-[280px] md:max-w-[420px] aspect-square flex flex-col items-center justify-center animate-zoom-in pt-12">
                        <div className={`absolute inset-0 blur-[80px] opacity-30 rounded-full animate-pulse ${isShame ? 'bg-red-600' : 'bg-indigo-500'}`}></div>
                        <img 
                            src={award.img} 
                            alt={award.name} 
                            className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(255,255,255,0.2)] transform transition-transform hover:scale-105 duration-700" 
                        />
                    </div>
                    
                    <div className="relative z-10 space-y-10 max-w-3xl">
                        <div className="space-y-4">
                            <h2 className={`text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-none ${isShame ? 'text-red-500 drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]' : 'text-indigo-400 drop-shadow-[0_0_25px_rgba(129,140,248,0.5)]'}`}>
                                {award.name}
                            </h2>
                        </div>

                        <div className="space-y-6 px-6 bg-white/5 py-10 rounded-[2.5rem] border border-white/10 backdrop-blur-2xl relative overflow-hidden group/rule shadow-2xl">
                            <div className={`absolute top-0 left-0 w-1 h-full ${isShame ? 'bg-red-600' : 'bg-indigo-600'}`}></div>
                            <p className="text-2xl md:text-4xl text-slate-100 font-bold leading-tight italic max-w-2xl mx-auto tracking-tight">
                                "{award.desc}"
                            </p>
                        </div>

                        {winnerData && (
                            <div className="animate-fade-in pt-4 pb-12 w-full max-w-2xl mx-auto">
                                <div className={`flex flex-col items-center p-8 rounded-[3rem] border shadow-2xl space-y-8 ${isShame ? 'bg-red-950/20 border-red-900/30' : 'bg-black/60 border-white/5'}`}>
                                    <p className={`text-[10px] font-black uppercase tracking-[0.5em] ${isShame ? 'text-red-500/60' : 'text-slate-500'}`}>
                                        {winnerData.isMatchupAward ? "PROTAGONISTAS DEL MATCHUP" : 
                                         winnerData.isPlural ? (isShame ? "Ocupantes Actuales del Muro" : "Poseedores Actuales del Título") : 
                                         (isShame ? "Ocupante Actual del Muro" : "Poseedor Actual del Título")}
                                    </p>
                                    
                                    <div className="space-y-2">
                                        <p className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter ${isShame ? 'drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]' : ''}`} style={{ color: winnerData.color }}>
                                            {isDipperAward ? winnerData.dipperInfo?.teamName : winnerData.full}
                                        </p>
                                        
                                        {(winnerData.protagonists || isDipperAward) && award.id !== 30 && !winnerData.romperachasInfo && !winnerData.abuseInfo && (
                                            <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-white/40">
                                                PROTAGONISTA: <span className="text-white/80">{isDipperAward ? winnerData.dipperInfo?.playerName : winnerData.protagonists}</span>
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 w-full pt-6 border-t border-white/5">
                                        
                                        {winnerData.dipperInfo ? (
                                            <div className="flex flex-col items-center space-y-6 w-full">
                                                <div className="flex flex-col items-center space-y-1">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400/60">Momento de la Hazaña</p>
                                                    <p className="text-lg md:text-2xl font-mono font-black text-white uppercase">DÍA {winnerData.dipperInfo.day}</p>
                                                </div>
                                                
                                                <div className="bg-indigo-600/20 px-8 py-4 rounded-2xl border border-indigo-500/40 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                                                    <p className="text-xl md:text-3xl font-black text-indigo-300 italic tracking-tighter uppercase">
                                                        FPTS REGISTRADOS: {winnerData.dipperInfo.fpts.toFixed(2)}
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left max-h-64 overflow-y-auto custom-scrollbar pr-2">
                                                    <div className="bg-white/5 p-5 rounded-[2rem] border border-white/10 space-y-2">
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-emerald-400 mb-1">DESGLOSE DE ACCIÓN</p>
                                                        <p className="text-xs md:text-sm font-bold text-slate-200 leading-relaxed italic">
                                                            {winnerData.dipperInfo.statsDetail}
                                                        </p>
                                                    </div>
                                                    <div className="bg-red-950/10 p-5 rounded-[2rem] border border-red-900/20 space-y-2">
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-red-400 mb-1">PUNTOS RESTADOS (NEGATIVOS)</p>
                                                        <p className="text-xs md:text-sm font-bold text-red-200/70 leading-relaxed italic">
                                                            {winnerData.dipperInfo.negatives}
                                                        </p>
                                                    </div>
                                                </div>
                                                
                                                <div className="pt-2">
                                                    <p className="text-[10px] font-mono font-black text-indigo-500 uppercase tracking-[0.2em]" style={{ color: winnerData.dipperInfo.color }}>
                                                        POSEEDOR ACTUAL: {winnerData.dipperInfo.teamName}
                                                    </p>
                                                </div>
                                            </div>
                                        ) :
                                        winnerData.abuseInfo ? (
                                            <div className="flex flex-col items-center space-y-6 w-full">
                                                <div className="flex flex-col items-center space-y-1">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-amber-500/60">Títulos de Dominio Acumulados</p>
                                                    <p className="text-lg md:text-2xl font-mono font-black text-white uppercase">{winnerData.abuseInfo.count} PALIZAS SEMANALES</p>
                                                </div>
                                                <div className="w-full max-h-48 overflow-y-auto custom-scrollbar pr-2 space-y-3">
                                                    {winnerData.abuseInfo.history.map((b, i) => (
                                                        <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10 text-left">
                                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">REGISTRO DE DOMINIO</p>
                                                            <p className="text-xs font-bold text-slate-200">VÍCTIMA DE PALIZA: {normalizeDisplay(b.opponent)} (Semana {b.week})</p>
                                                            <p className="text-[10px] font-mono font-black text-amber-500 uppercase mt-1">MARGEN DE LA VICTORIA: +{b.margin.toFixed(1)} PUNTOS</p>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="pt-2">
                                                    <p className="text-[10px] font-mono font-black text-amber-500 uppercase tracking-[0.2em]">
                                                        POSEEDOR ACTUAL: {winnerData.abuseInfo.teamName}
                                                    </p>
                                                </div>
                                            </div>
                                        ) :
                                        winnerData.romperachasInfo ? (
                                            <div className="flex flex-col items-center space-y-6 w-full">
                                                <div className="flex flex-col items-center space-y-1">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-amber-500/60">Detalles de la Hazaña</p>
                                                    <p className="text-lg md:text-2xl font-mono font-black text-white uppercase">{winnerData.romperachasInfo.rachaCortada}</p>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left">
                                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">Verdugo</p>
                                                        <p className="text-xs font-bold text-slate-200">{winnerData.romperachasInfo.winnerLabel}</p>
                                                    </div>
                                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">Víctima</p>
                                                        <p className="text-xs font-bold text-slate-200">{winnerData.romperachasInfo.victimLabel}</p>
                                                    </div>
                                                </div>
                                                <div className="pt-2">
                                                    <p className="text-[10px] font-mono font-black text-amber-500 uppercase tracking-[0.2em]">
                                                        {winnerData.romperachasInfo.matchupLabel}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : 
                                        winnerData.rebellionInfo ? (
                                            <div className="flex flex-col items-center space-y-4 w-full">
                                                <div className="flex flex-col items-center space-y-1">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400/60">Registro de la Hazaña</p>
                                                    <p className="text-lg md:text-2xl font-mono font-black text-white uppercase">{winnerData.rebellionInfo.rachaCortada}</p>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left">
                                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">POSICIÓN DEL HUMILDE EN LA TABLA GENERAL</p>
                                                        <p className="text-xs font-bold text-slate-200">#{winnerData.rebellionInfo.winnerRank}</p>
                                                    </div>
                                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">VÍCTIMA</p>
                                                        <p className="text-xs font-bold text-slate-200">{winnerData.rebellionInfo.victimSuperior}</p>
                                                    </div>
                                                </div>
                                                <div className="pt-2">
                                                    <p className="text-[10px] font-mono font-black text-indigo-500 uppercase tracking-[0.2em]">
                                                        {winnerData.rebellionInfo.matchupHazaña}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex flex-col items-center space-y-1">
                                                    <p className={`text-[10px] font-black uppercase tracking-widest ${isShame ? 'text-red-400/60' : 'text-indigo-400/60'}`}>
                                                        {isShame ? 'REGISTRO DE LA CAÍDA' : 'REGISTRO TÉCNICO'}
                                                    </p>
                                                    <p className={`text-lg md:text-2xl font-mono font-black text-white uppercase ${award.id === 58 || award.id === 61 || award.id === 59 ? 'text-red-400' : ''}`}>
                                                        {winnerData.stat}
                                                    </p>
                                                </div>

                                                {award.id === 30 && winnerData.supermanContributors.length > 0 && (
                                                    <div className="flex flex-col items-center space-y-3 w-full">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Top Contribuidores</p>
                                                        <div className="flex flex-col gap-2 w-full max-sm:px-4">
                                                            {winnerData.supermanContributors.map((msg, i) => (
                                                                <div key={i} className="flex justify-center bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                                                    <span className="text-[11px] font-black uppercase text-indigo-400 italic tracking-tight">{msg}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {winnerData.streakVictims && winnerData.streakVictims.length > 0 ? (
                                                    <div className="flex flex-col items-center space-y-3 w-full">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Historial de la Racha (Víctimas)</p>
                                                        <div className="flex flex-col gap-2 w-full max-sm:px-4">
                                                            {winnerData.streakVictims.map((v, i) => (
                                                                <div key={i} className="flex justify-between items-center bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                                                    <span className="text-[11px] font-black uppercase text-white/90 italic tracking-tight">VÍCTIMA: {v.opponent}</span>
                                                                    <span className="text-[10px] font-mono font-bold text-indigo-400/80">(Semana {v.week})</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ) : winnerData.victim && (
                                                    <div className="flex flex-col items-center space-y-1">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                                                            {isShame ? 'VERDUGO / BENEFICIADO' : 'RIVAL'}
                                                        </p>
                                                        <p className={`text-lg md:text-xl font-bold uppercase italic tracking-tight ${isShame ? 'text-red-400' : 'text-white/90'}`}>
                                                            {winnerData.victim}
                                                        </p>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    {!winnerData.rebellionInfo && !winnerData.romperachasInfo && !winnerData.abuseInfo && !winnerData.dipperInfo && (
                                        <div className="pt-4 w-full px-2">
                                            <p className="text-[9px] md:text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest bg-white/5 py-3 px-6 rounded-full inline-block">
                                                {isShame ? 'QUEMADO EN:' : 'LOGRADO EN:'} 
                                                <span className="text-white ml-1">
                                                    {winnerData.originalRecord.week || winnerData.originalRecord.matchup || winnerData.originalRecord.matchup_start ? 
                                                        `SEMANA ${winnerData.originalRecord.week || winnerData.originalRecord.matchup || winnerData.originalRecord.matchup_start}` : 
                                                        'MATCHUP RECIENTE'}
                                                </span>
                                                {winnerData.originalRecord.day && (
                                                    <span className={`${isShame ? 'text-red-400/80' : 'text-indigo-400/80'} ml-1`}>(Día {winnerData.originalRecord.day})</span>
                                                )}
                                                <span className="mx-2 text-white/20">•</span>
                                                <span className="text-slate-300">{formatDateFriendly(winnerData.originalRecord.date)}</span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="sticky bottom-0 z-10 p-10 flex justify-center bg-[#01030d]/90 backdrop-blur-xl border-t border-white/5">
                    <button 
                        onClick={onClose}
                        className="px-12 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-black uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center gap-3 shadow-2xl"
                    >
                        <ArrowLeft size={16} /> Volver a la Galería
                    </button>
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [activeTab, setActiveTab] = useState('standings');
    const [rosterModalOpen, setRosterModalOpen] = useState(false);
    const [galaOpen, setGalaOpen] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
    const [selectedAward, setSelectedAward] = useState<Award | null>(null);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [showGoodbye, setShowGoodbye] = useState(false);
    
    useEffect(() => { 
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
    }, [activeTab]);

    const handleLogout = () => { 
        setIsLoggingOut(true); 
        setTimeout(() => { setShowGoodbye(true); }, 600); 
    };

    const renderView = () => {
        switch(activeTab) {
            case 'standings': return <StandingsView onSelectTeam={setSelectedTeam} />;
            case 'matchups': return <MatchupsView />;
            case 'jornadas': return <StatsView />;
            case 'fantasy': return <FantasyView />;
            case 'real': return <RealStatsView />;
            case 'records': return <RecordsView />;
            case 'premios': return <AwardsView onSelectAward={setSelectedAward} />;
            case 'ilmt': return <ElOjoIlmt />;
            default: return <StandingsView onSelectTeam={setSelectedTeam} />;
        }
    };

    if (showGoodbye) return <LogoutOverlay />;

    return (
        <div className={`min-h-screen bg-[#020617] text-white font-sans selection:bg-indigo-500/30 ${isLoggingOut ? 'tv-off-effect overflow-hidden h-screen' : ''}`}>
            <Background /><Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
            <div className="md:ml-64 min-h-screen flex flex-col relative pb-0">
                 <Header onOpenRosters={() => setRosterModalOpen(true)} onOpenGala={() => setGalaOpen(true)} />
                 <main className="flex-1 p-3 md:p-8 max-w-7xl mx-auto w-full pb-32 md:pb-0">{renderView()}</main>
            </div>
            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
            {rosterModalOpen && <RosterModal onClose={() => setRosterModalOpen(false)} />}
            {galaOpen && <AwardGalaView onClose={() => setGalaOpen(false)} />}
            {selectedTeam && <TeamProfileView team={selectedTeam} onClose={() => setSelectedTeam(null)} />}
            {selectedAward && <AwardDetailModal award={selectedAward} onClose={() => setSelectedAward(null)} />}
        </div>
    );
};

export default App;
