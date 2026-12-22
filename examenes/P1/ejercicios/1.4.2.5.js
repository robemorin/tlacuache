import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.2. Porcentaje de error",
    titulo: "Notación científica, volumen de esfera y porcentaje de error",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se dice que el hierro que hay en el asteroide <em>16 Psyche</em> tiene un valor de $8973$ cuatrillones estadounidenses de euros (EUR), donde un cuatrillón estadounidense $= 10^{15}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor del hierro en la forma $a \\times 10^k$, donde $1 \\le a < 10$, $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>James cree que el asteroide es aproximadamente una esfera de radio $113\\text{ km}$ y utiliza esta información para estimar el volumen del asteroide.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la estimación del volumen que hizo James, en $\\text{km}^3$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Más adelante descubren que el volumen real del asteroide es de $6.074 \\times 10^6\\text{ km}^3$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el porcentaje de error de la estimación del volumen que hizo James.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
