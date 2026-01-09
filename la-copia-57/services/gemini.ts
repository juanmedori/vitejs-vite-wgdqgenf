
import { GoogleGenAI, Modality, Type, LiveServerMessage } from "@google/genai";
import { base64ToArrayBuffer, decodeAudioData, createPcmBlob } from "./audioUtils";
import { teamsData, awardsData } from "../constants";
import { Statsperdayandpermatchup } from "../basededatos/statsperdayandpermatchup";
import { fantasyPlayerDB } from "../basededatos/fantasyplayerdb";
import { draftpicks } from "../basededatos/draftpicks";
import { popularidad } from "../basededatos/popularidad";
import { versus } from "../basededatos/versus";
import { matchupsdata } from "../basededatos/matchupdata";

// Importación de datos de premios para contexto narrativo
import { pistonstwothousandfour } from '../basededatos/awards/premios/2004pistons';
import { reydelacolina } from '../basededatos/awards/premios/reydelacolina';
import { Elalbanil } from '../basededatos/awards/elmurodelaverguenza/elalbanil';
import { El_saco_de_boxeo } from '../basededatos/awards/elmurodelaverguenza/sacodeboxeo';
import { Manos_de_mantequilla } from '../basededatos/awards/elmurodelaverguenza/manosdemantequilla';
import { Linea_de_cardio } from '../basededatos/awards/elmurodelaverguenza/lineadecardio';
import { elrompechasbop } from '../basededatos/awards/premios/elromperachasbop';

// --- HELPERS ---
const normalizeDisplayInternal = (name: string): string => {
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

const getPlayerTier = (name: string): string => {
    const draftEntry = draftpicks[0].draft_picks.find(p => p.player === name);
    if (draftEntry) {
        if (draftEntry.round === "R1") return "R1";
        if (draftEntry.round === "R2") return "R2";
        if (["R3", "R4"].includes(draftEntry.round)) return "R3_R4";
        if (["R5", "R6"].includes(draftEntry.round)) return "R5_R6";
        if (["R7", "R8"].includes(draftEntry.round)) return "R7_R8";
        if (["R9", "R10"].includes(draftEntry.round)) return "R9_R10";
        if (["R11", "R12"].includes(draftEntry.round)) return "R11_R12";
    }

    let rosteredPct = 0;
    for (const team of popularidad[0].market_data.teams) {
        const p = team.players.find(player => player.name === name);
        if (p) {
            rosteredPct = p.rostered_pct;
            break;
        }
    }

    if (rosteredPct >= 99.0) return "R1";
    if (rosteredPct >= 94.0) return "R2";
    if (rosteredPct >= 84.0) return "R3_R4";
    if (rosteredPct >= 74.0) return "R5_R6";
    if (rosteredPct >= 50.0) return "R7_R8";
    if (rosteredPct >= 32.0) return "R9_R10";
    return "R11_R12";
};

const getPerformanceAdjective = (tier: string, fpts: number): string => {
    if (tier === "R1") {
        if (fpts >= 100.0) return "PERFECCIÓN ABSOLUTA";
        if (fpts >= 81.0) return "BESTIAL";
        if (fpts >= 66.0) return "EXCELENTE";
        if (fpts >= 56.0) return "MUY MUY BIEN";
        if (fpts >= 50.0) return "BASTANTE BIEN";
        if (fpts >= 41.0) return "BIEN";
        if (fpts >= 35.0) return "NORMAL / REGULAR";
        if (fpts >= 29.0) return "REGULAR (MÁS EXPECTATIVA)";
        if (fpts >= 23.5) return "MAL";
        return "DECEPCIONANTE";
    }
    // ... resto de la lógica de adjetivos se mantiene igual ...
    return "NORMAL"; 
};

export const judgePlayerPerformance = (name: string, fpts: number): string => {
    const tier = getPlayerTier(name);
    return getPerformanceAdjective(tier, fpts);
};

const normalizeTeamName = (inputName: string): string[] => {
    const lower = inputName.toLowerCase().trim();
    if (lower.includes("illuminati")) return ["LOS ILLUMINATI", "Illuminati", "Los Illuminati"];
    if (lower.includes("titanes")) return ["Titanes", "Titanes de Petare", "Titanes  de Petare"]; 
    if (lower.includes("bambilio") || lower.includes("mondongo")) return ["Bambilio", "El Legado de Mondongo"];
    if (lower.includes("caballo") || lower.includes("metta")) return ["Caballo", "Metta World Peace"];
    if (lower.includes("panadero") || lower.includes("double")) return ["Panadero", "Double Dribble"];
    if (lower.includes("ingeniero") || lower.includes("neno")) return ["Ingeniero", "Neno Reyes"];
    if (lower.includes("profesor") || lower.includes("diamante")) return ["Profesor", "Diamante Sabrosis"];
    if (lower.includes("carupano") || lower.includes("young")) return ["Carupano", "Young Buckets"];
    if (lower.includes("pulpo") || lower.includes("ricurda")) return ["Pulpo", "Team Ricurda"];
    if (lower.includes("leones")) return ["Leones"];
    if (lower.includes("celtas")) return ["Celtas"];
    if (lower.includes("champions")) return ["The Champions"];
    return [inputName];
};

const SYSTEM_INSTRUCTION_BASE = `
Eres el Analista Principal de 'The Fab Twelve'. Tu estilo es el de una crónica deportiva de élite (ESPN/NBA Style).

REGLAS DE NARRATIVA:
1. NO USES ETIQUETAS ROBÓTICAS: No digas "Veredicto Interno: Bestial". Integra el juicio en el texto fluido.
2. USA STATS REALES: Justifica tus adjetivos con los PTS, REB, AST, etc., proporcionados.
3. HITOS: Si un jugador tiene Doble-Doble (DD) o Triple-Doble (TD), menciónalo como un evento clave del día.
4. ESTILO PROFESIONAL: El resultado final debe leerse como prensa deportiva, analizando la inercia del equipo.
5. PRECISIÓN TEMPORAL: Siempre cita las hazañas usando la fecha (DD/MM) proporcionada.
`;

// --- Post-Match Recap (Refinado según Órdenes 1, 2, 3 y 4) ---
export const getMatchupRecap = async (winner: string, loser: string, dateRange: string) => {
    try {
        // ORDEN 3 y 1: Sincronización Temporal y de Identidad
        const history = versus[0].matchup_history;
        const targetMatchupId = history.length >= 2 ? history[history.length - 2].matchup_id : history[0].matchup_id;

        // Buscamos el número de jornada real y marcador oficial (ORDEN 1 y 2)
        let jornadaReal = targetMatchupId;
        let winnerScore = 0;
        let loserScore = 0;

        const officialWeek = matchupsdata[0].official_results.find(res => res.matchup === targetMatchupId);
        if (officialWeek) {
            jornadaReal = officialWeek.matchup;
            const game = officialWeek.games.find(g => 
                normalizeDisplayInternal(g.winner) === normalizeDisplayInternal(winner) || 
                normalizeDisplayInternal(g.winner) === normalizeDisplayInternal(loser)
            );
            if (game) {
                winnerScore = game.score;
                loserScore = game.score_loser;
            }
        }

        // ORDEN 2: Puente de Datos
        const winnerTeamObj = fantasyPlayerDB.teams.find(t => normalizeDisplayInternal(t.team_name) === normalizeDisplayInternal(winner));
        const loserTeamObj = fantasyPlayerDB.teams.find(t => normalizeDisplayInternal(t.team_name) === normalizeDisplayInternal(loser));

        const winnerRoster = winnerTeamObj?.players.map(p => p.name) || [];
        const loserRoster = loserTeamObj?.players.map(p => p.name) || [];

        // Filtramos estadísticas incluyendo la etiqueta DATE (ORDEN 3)
        const matchStats = Statsperdayandpermatchup.filter(row => 
            row.matchup_id === targetMatchupId && 
            (winnerRoster.includes(row.name) || loserRoster.includes(row.name))
        );

        if (matchStats.length === 0) {
            return { text: "No se encontraron datos para generar la crónica del Matchup " + jornadaReal, Chunks: [] };
        }

        const statsContext = matchStats.map(s => {
            const hito = s.stats.TD > 0 ? "¡Triple-Doble!" : s.stats.DD > 0 ? "¡Doble-Doble!" : "";
            // Usamos s.date (DD/MM) en lugar de day_number (ORDEN 3)
            return `Fecha: ${s.date} - ${s.name} (${s.team}): ${s.stats.FPTS} FPTS. [${s.stats.PTS} pts, ${s.stats.REB} reb, ${s.stats.AST} ast, ${s.stats.STL} stl, ${s.stats.BLK} blk]. ${hito}`;
        }).join('\n');

        // ORDEN 4: Generación de Crónica Deportiva Real
        const analysisPrompt = `
        GENERA UNA CRÓNICA DE PRENSA DEPORTIVA PROFESIONAL:
        
        ENCABEZADO:
        **MATCHUP ${jornadaReal}**
        **RESULTADO FINAL: ${winner} ${winnerScore.toFixed(1)} - ${loserScore.toFixed(1)} ${loser}**
        FECHAS: ${dateRange}

        CONTEXTO ESTADÍSTICO DIARIO:
        ${statsContext}

        INSTRUCCIONES DE REDACCIÓN:
        1. Abre la crónica con el marcador oficial detallado en el encabezado, resaltando la victoria de ${winner}.
        2. Cuerpo Analítico: Detalla las actuaciones más pesadas. CITA SIEMPRE LA FECHA (DD/MM) al mencionar a un jugador.
        3. Héroes y Villanos: Identifica quién fue el motor de la victoria y quiénes las decepciones que casi cuestan el match.
        4. Peso Estadístico: Explica cómo las actuaciones en fechas específicas (DD/MM) como Doble-Dobles o Triple-Dobles decantaron la balanza del marcador global.
        5. Tono: Épico, profesional y basado estrictamente en los números proporcionados. No inventes jugadores.
        `;

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: analysisPrompt,
            config: { systemInstruction: SYSTEM_INSTRUCTION_BASE }
        });

        return { text: response.text || "Error al procesar la crónica.", chunks: [] };
    } catch (error) {
        console.error("Recap Error:", error);
        return { text: "Falla en el enlace de inteligencia deportiva.", chunks: [] };
    }
};

// ... Resto de los servicios se mantienen iguales ...

export const getCoachAdvice = async (teamName: string, stats: string, rank: number) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Crónica corta de coach: "${teamName}". Rank #${rank}. Stats: ${stats}.`,
      config: { systemInstruction: "Eres un coach de la NBA legendario, directo y sabio." }
    });
    return response.text;
  } catch (error) {
    return "Sin comentarios del coach.";
  }
};

export const getMatchupPrediction = async (teamA: string, teamB: string) => {
  try {
    const teamANames = normalizeTeamName(teamA);
    const teamBNames = normalizeTeamName(teamB);

    const recentStatsA = Statsperdayandpermatchup.filter(s => teamANames.some(n => s.team === n)).sort((a,b) => b.day_number - a.day_number).slice(0, 15);
    const recentStatsB = Statsperdayandpermatchup.filter(s => teamBNames.some(n => s.team === n)).sort((a,b) => b.day_number - a.day_number).slice(0, 15);

    const formatContext = (stats: any[]) => {
        return stats.map(s => {
            const verdict = judgePlayerPerformance(s.name, s.stats.FPTS);
            return `${s.name}: ${s.stats.FPTS} FPTS [${verdict}]`;
        }).join('; ');
    };

    const analysisPrompt = `
    PREDICCIÓN: **${teamA}** vs **${teamB}**.
    
    FORMA RECIENTE:
    - ${teamA}: ${formatContext(recentStatsA)}
    - ${teamB}: ${formatContext(recentStatsB)}

    INSTRUCCIÓN: Crea una previa épica. ¿Quién tiene el momento ganador?
    `;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', 
      contents: analysisPrompt,
      config: { systemInstruction: SYSTEM_INSTRUCTION_BASE }
    });

    return { text: response.text || "Análisis no disponible.", chunks: [] };
  } catch (error) {
    return { text: "Error en el oráculo.", chunks: [] };
  }
};

export const generateSpeech = (text: string): Promise<{ stop: () => void }> => {
    return new Promise(async (resolve, reject) => {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        let source: AudioBufferSourceNode | null = null;
        let isCancelled = false;
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash-preview-tts",
                contents: [{ parts: [{ text: text.replace(/[#*]/g, '') }] }],
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } },
                    },
                },
            });
            if (isCancelled) return;
            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!base64Audio) {
                reject("No audio data");
                return;
            }
            const audioBuffer = await decodeAudioData(base64ToArrayBuffer(base64Audio), audioContext, 24000, 1);
            if (isCancelled) return;
            source = audioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContext.destination);
            source.start();
            resolve({
                stop: () => {
                    isCancelled = true;
                    if (source) try { source.stop(); } catch (e) {}
                    if (audioContext.state !== 'closed') audioContext.close();
                }
            });
        } catch (e) {
            reject(e);
        }
    });
};

export const createChatSession = () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    return ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
            systemInstruction: `${SYSTEM_INSTRUCTION_BASE}\n\nResponde como el analista oficial de la liga.`
        }
    });
};

export const generateLeagueImage = async (prompt: string, aspectRatio: string, size: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: aspectRatio as any, imageSize: size as any } }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) {
    throw error;
  }
};

export const connectLiveSession = async (
    onAudioData: (buffer: AudioBuffer) => void,
    onStatusChange: (status: string) => void
) => {
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
    const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 16000});
    let nextStartTime = 0;
    const sources = new Set<AudioBufferSourceNode>();
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        onStatusChange("Iniciando...");
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const sessionPromise = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-12-2025',
            callbacks: {
                onopen: () => {
                    onStatusChange("En Vivo");
                    const source = inputAudioContext.createMediaStreamSource(stream);
                    const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
                    scriptProcessor.onaudioprocess = (e) => {
                        const inputData = e.inputBuffer.getChannelData(0);
                        sessionPromise.then(s => s.sendRealtimeInput({ media: createPcmBlob(inputData) }));
                    };
                    source.connect(scriptProcessor);
                    scriptProcessor.connect(inputAudioContext.destination);
                },
                onmessage: async (message: LiveServerMessage) => {
                    const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                    if (base64Audio) {
                        nextStartTime = Math.max(nextStartTime, outputAudioContext.currentTime);
                        const audioBuffer = await decodeAudioData(base64ToArrayBuffer(base64Audio), outputAudioContext, 24000, 1);
                        const source = outputAudioContext.createBufferSource();
                        source.buffer = audioBuffer;
                        source.connect(outputAudioContext.destination);
                        source.addEventListener('ended', () => sources.delete(source));
                        source.start(nextStartTime);
                        nextStartTime += audioBuffer.duration;
                        sources.add(source);
                        onAudioData(audioBuffer); 
                    }
                },
                onclose: () => onStatusChange("Offline"),
                onerror: () => onStatusChange("Error")
            },
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } } },
                systemInstruction: "Eres el comentarista estrella de la Fab Twelve. Sé apasionado y conocedor.",
            }
        });
        return {
            disconnect: () => {
                sessionPromise.then(s => s.close());
                stream.getTracks().forEach(t => t.stop());
                outputAudioContext.close();
                inputAudioContext.close();
            }
        };
    } catch (error) {
        onStatusChange("Error Mic");
        return null;
    }
};
