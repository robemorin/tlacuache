import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas y cálculo financiero con redondeo",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>En esta pregunta, dé todas las respuestas redondeando a dos lugares decimales.</strong></p>
      <p>Javier se va de viaje de negocios a Venezuela y se lleva $5000$ dólares estadounidenses (USD). Cuando llega cambia $\\text{USD } 3000$ a bolívares venezolanos (VEF).</p>
      <p>El tipo de cambio aplicado es $\\text{USD } 1 = \\text{VEF } 6.3021$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad de VEF que recibe Javier.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Durante su estancia en Venezuela, Javier gasta $\\text{USD } 1250$ y $\\text{VEF } 12000$. Al volver a casa, Javier cambia los VEF que le han sobrado a USD.</p>
      <p>El tipo de cambio aplicado es $\\text{USD } 1 = \\text{VEF } 8.7268$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la cantidad total de USD que le han sobrado a Javier de los $\\text{USD } 5000$ iniciales tras su viaje a Venezuela.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
