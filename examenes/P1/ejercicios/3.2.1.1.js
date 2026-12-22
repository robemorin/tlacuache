import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.1. Razones trigonométricas en triángulos rectángulos",
    titulo: "Rumbos y trigonometría en triángulo rectángulo",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ1-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un barco navega $8\\text{ km}$ con un rumbo de $315^\\circ$ y luego otros $6\\text{ km}$ con un rumbo de $045^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Halle</strong> el rumbo con el que debe navegar el barco para regresar directamente al punto de partida.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Diagrama con rumbos $315^\\circ$ y $045^\\circ$; reconocimiento de triángulo rectángulo con catetos $8\\text{ km}$ y $6\\text{ km}$.</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Ángulo en el triángulo: $\\arctan\\left(\\dfrac{6}{8}\\right) = 36.869\\dots^\\circ \\Rightarrow$ rumbo de regreso $= 135^\\circ + \\arctan\\left(\\dfrac{6}{8}\\right) = 172^\\circ \\quad (171.869\\dots^\\circ)$</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
