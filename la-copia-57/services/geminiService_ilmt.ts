import { GoogleGenAI } from "@google/genai";
import { InjuryReport, InjuryStatus, ReportCategory } from "../types";
import { DAY_TRANSLATIONS } from "../constants_ilmt";

const TARGET_URL = 'https://basketballmonster.com/playernews.aspx';

/**
 * Traduce los días de la semana en una cadena de texto de matchup.
 */
const translateMatchupString = (text: string): string => {
  let translated = text;
  Object.entries(DAY_TRANSLATIONS).forEach(([eng, esp]) => {
    const regex = new RegExp(`\\b${eng}\\b`, 'gi');
    translated = translated.replace(regex, esp);
  });
  return translated.trim();
};

/**
 * Envía un lote de textos a Gemini para su traducción bajo reglas estrictas.
 */
const translateDetailsBatch = async (detailsList: string[]): Promise<Record<string, string>> => {
  if (detailsList.length === 0) return {};
  const uniqueDetails = Array.from(new Set(detailsList.filter(d => d.trim().length > 0)));
  if (uniqueDetails.length === 0) return {};

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const prompt = `Eres el sistema de inteligencia "EL OJO ILLUMINATI", experto en NBA y Fantasy. Traduce estas noticias al español de forma profesional y concisa.

REGLAS ESTRICTAS DE TRADUCCIÓN:
1. 'Personal reasons' -> 'Motivos personales'.
2. 'Started 2nd Half rather than [Name]' -> 'Inició la 2da mitad en lugar de [Name]'.
3. 'lower back soreness' -> 'Dolor lumbar'.
4. 'playing time' -> 'Minutos de juego'.
5. 'Has Returned' -> 'Ha regresado al partido'.
6. 'Available to Return' -> 'Disponible para reingresar'.
7. 'In the Locker Room' -> 'En el vestuario evaluándose'.
8. 'Starting' o 'Starts' -> 'Titular'.
9. 'Back on Bench' -> 'Al banquillo'.
10. 'Out' -> 'Inactivo / Fuera'.
11. Traduce lesiones: 'ankle sprain' -> 'Esguince de tobillo', 'knee soreness' -> 'Molestias en rodilla'.
12. NO incluyas el nombre del jugador en la traducción.
13. Devuelve un objeto JSON con el mapeo { "texto_original": "traducción_español" }.

Textos a traducir: ${JSON.stringify(uniqueDetails)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    return {};
  }
};

/**
 * Obtiene el contenido HTML de una URL saltando bloqueos CORS mediante sistema de Doble Túnel.
 */
export const fetchHTMLContent = async (url: string): Promise<string> => {
  const allOriginsUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}&_=${Date.now()}`;
  const corsProxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;

  // Intento 1: AllOrigins (con cache bust)
  try {
    const response = await fetch(allOriginsUrl);
    if (response.ok) {
      const data = await response.json();
      if (data.contents) return data.contents;
    }
  } catch (e) {}

  // Intento 2: CorsProxy (Respaldo de la app original)
  try {
    const response = await fetch(corsProxyUrl);
    if (response.ok) return await response.text();
  } catch (e) {}

  throw new Error("Sincronización de inteligencia fallida.");
};

/**
 * Orquestador principal: Obtiene, parsea y traduce los reportes de lesiones.
 */
export const fetchInjuryReports = async (): Promise<InjuryReport[]> => {
  try {
    const htmlString = await fetchHTMLContent(TARGET_URL);
    if (!htmlString) return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const items = doc.querySelectorAll('.q-item.q-su-item');
    const rawData: any[] = [];

    items.forEach((el) => {
      const playerName = el.querySelector('.q-title a')?.textContent?.trim() || 'Desconocido';
      const infoSpans = el.querySelectorAll('.q-player-info');
      const team = infoSpans[0]?.textContent?.trim() || 'N/A';
      const position = infoSpans[1]?.textContent?.trim() || 'N/A';
      const indicator = el.querySelector('.status-square')?.textContent?.trim()?.toUpperCase() || '';
      const statusUpdateEl = el.querySelector('.status-update-player-status');
      let newsText = statusUpdateEl?.textContent?.trim() || '';
      const matchupEl = el.querySelector('div.ml-1.small');
      const matchupInfo = matchupEl ? translateMatchupString(matchupEl.textContent || '') : '';

      const timestamp = el.querySelector('.q-date')?.textContent?.trim() || 'N/A';
      const gravity = el.querySelector('span[alt="news level"]')?.textContent?.trim() || '';

      let status: InjuryStatus = 'INFO';
      const lowFullText = newsText.toLowerCase();

      // LOGICA DE PRIORIDAD ABSOLUTA BASKETBALL MONSTERS
      if (indicator === 'OFF INJ') {
        status = 'OFF_INJ';
      } else if (indicator === 'S') {
        status = 'STARTS';
      } else if (indicator === 'B') {
        status = 'B';
      } else if (indicator === 'BN') {
        status = 'BN';
      } else if (indicator === 'IN' || indicator === 'PLAYING') {
        status = 'PLAYING';
      }
      // LOGICA DE ESTADOS DINÁMICOS Y MÉDICOS
      else if (lowFullText.includes('locker room')) {
        status = 'LR';
      } else if (lowFullText.includes('returned to the game') || lowFullText.includes('has returned')) {
        status = 'RET';
      } else if (indicator === 'OUT' || indicator === 'INJ' || lowFullText.includes('out for')) {
        status = 'OUT';
      } else if (lowFullText.includes('2nd half')) {
        status = '2ndHalf';
      } else if (indicator === 'Q') {
        status = 'QUESTIONABLE';
      } else if (indicator === 'D') {
        status = 'DOUBTFUL';
      } else if (indicator === 'P' || indicator === 'PR') {
        status = 'PROBABLE';
      } else if (indicator === 'RET') {
        status = 'RET';
      }

      rawData.push({
        playerName,
        team,
        position,
        status,
        category: 'REPORTE MÉDICO' as ReportCategory,
        rawNews: newsText || 'Actualización de estado',
        matchupInfo,
        timestamp,
        gravity
      });
    });

    if (rawData.length === 0) return [];

    const newsBatch = rawData.map(r => r.rawNews);
    const translationMap = await translateDetailsBatch(newsBatch);

    return rawData.map((r, index) => ({
      id: `rep-${r.playerName}-${index}`,
      playerName: r.playerName,
      team: r.team,
      position: r.position,
      status: r.status,
      category: r.category,
      details: translationMap[r.rawNews] || r.rawNews,
      matchupInfo: r.matchupInfo,
      timestamp: r.timestamp,
      gravity: r.gravity
    }));
  } catch (error) {
    console.error("fetchInjuryReports Error:", error);
    return [];
  }
};