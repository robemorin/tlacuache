import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.2. Porcentaje de error",
    titulo: "Asistencia a estadio: porcentaje de error y notación científica",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Cada año, el equipo de fútbol Peterson United juega $25$ partidos en su estadio local. El propietario de Peterson United afirmó que el año pasado la asistencia media por partido en su estadio local fue de $24\\,500$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Con base en la afirmación del propietario, <strong>calcule</strong> la asistencia total a los partidos en el estadio local de Peterson United el año pasado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La asistencia total real el año pasado fue de $617\\,700$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el porcentaje de error en la afirmación del propietario.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> su respuesta del apartado (b) en la forma $a \\times 10^k$, donde $1 \\le a < 10$, $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
