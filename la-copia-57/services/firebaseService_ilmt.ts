import { ref, set } from "firebase/database";
import { db } from "./firebaseConfig";
import { InjuryReport } from "../types";
import { STATUS_TRANSLATIONS } from "../constants_ilmt";

/**
 * Sincroniza los reportes obtenidos a la rama global de Firebase
 * para que todos los usuarios vean la misma información.
 */
export const syncIntelToFirebase = async (reports: InjuryReport[]) => {
  const reportsRef = ref(db, 'nba_intel/reports');

  const formattedReports = reports.map(report => ({
    playerName: report.playerName,
    status: STATUS_TRANSLATIONS[report.status] || report.status,
    details: report.details,
    category: report.category,
    matchupInfo: report.matchupInfo || 'N/A',
    last_updated: new Date().toLocaleString('es-ES', { timeZone: 'UTC' })
  }));

  try {
    await set(reportsRef, formattedReports);
    console.log("Ojo Illuminati: Sincronización en la nube exitosa.");
  } catch (error) {
    console.error("Error en sincronización Firebase:", error);
    throw error;
  }
};