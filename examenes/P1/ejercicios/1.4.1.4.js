import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.1. Error de estimación",
    titulo: "Cotas de error y volumen mínimo de la Gran Pirámide",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La Gran Pirámide de Guiza es la más antigua de las Siete Maravillas del Mundo Antiguo. Cuando se construyó, hace $4500$ años, las medidas de la pirámide se expresaban en codos reales egipcios ($\\text{REC}$).</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="260" height="165" viewBox="0 0 260 165" xmlns="http://www.w3.org/2000/svg">
          <!-- Pirámide de base cuadrada -->
          <polygon points="130,18 42,128 152,146" fill="#f8fafc" stroke="black" stroke-width="1.4"/>
          <polygon points="130,18 152,146 218,112" fill="#e2e8f0" stroke="black" stroke-width="1.4"/>
          <line x1="42" y1="128" x2="108" y2="96" stroke="black" stroke-width="1.1" stroke-dasharray="4,3"/>
          <line x1="108" y1="96" x2="218" y2="112" stroke="black" stroke-width="1.1" stroke-dasharray="4,3"/>
          <line x1="130" y1="18" x2="108" y2="96" stroke="black" stroke-width="1.1" stroke-dasharray="4,3"/>
          <!-- Altura -->
          <line x1="130" y1="18" x2="130" y2="121" stroke="black" stroke-width="1.2" stroke-dasharray="3,3"/>
          <polyline points="130,113 138,113 138,121" fill="none" stroke="black" stroke-width="1"/>
          <text x="135" y="92" font-family="Georgia, serif" font-size="11">280 REC</text>
          <text x="88" y="156" font-family="Georgia, serif" font-size="11" text-anchor="middle">440 REC</text>
          <text x="200" y="142" font-family="Georgia, serif" font-size="11" text-anchor="middle">440 REC</text>
        </svg>
      </div>
      <p>Viktor lee en internet que $1\\text{ REC}$ equivale a $0.52$ metros, redondeado a dos cifras decimales.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> las cotas superior e inferior de $1\\text{ REC}$ en metros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La Gran Pirámide de Guiza tiene una base cuadrada de $440\\text{ REC}$ de lado y una altura de $280\\text{ REC}$. Viktor supone que estas dos medidas son exactas y que la Gran Pirámide puede modelizarse como una pirámide de base cuadrada con caras lisas.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el volumen mínimo posible de la pirámide en metros cúbicos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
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
