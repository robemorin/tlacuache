import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.1. Error de estimación",
    titulo: "Cotas de precisión y volumen mínimo de una pirámide",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La Gran Pirámide de Guiza es la más antigua de las Siete Maravillas del Mundo Antiguo. Cuando fue construida, hace $4500$ años, las medidas de la pirámide se expresaban en codos reales egipcios (REC, por sus siglas en inglés).</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="260" height="150" viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Base cuadrada en perspectiva -->
          <polygon points="40,120 150,135 220,105 110,90" fill="#f1f5f9" stroke="#111" stroke-width="1.2"/>
          <!-- Aristas ocultas -->
          <line x1="130" y1="20" x2="110" y2="90" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="130" y1="20" x2="130" y2="112" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Aristas visibles -->
          <line x1="130" y1="20" x2="40" y2="120" stroke="#111" stroke-width="1.5"/>
          <line x1="130" y1="20" x2="150" y2="135" stroke="#111" stroke-width="1.5"/>
          <line x1="130" y1="20" x2="220" y2="105" stroke="#111" stroke-width="1.5"/>
          <!-- Ángulo recto en la base -->
          <polyline points="130,104 138,105 138,113" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Etiquetas -->
          <text x="135" y="75" font-family="Arial" font-size="11" fill="#111">280 REC</text>
          <text x="72" y="143" font-family="Arial" font-size="11" fill="#111">440 REC</text>
          <text x="182" y="132" font-family="Arial" font-size="11" fill="#111">440 REC</text>
        </svg>
      </div>
      <p>Viktor lee en internet que $1\\text{ REC}$ equivale a $0.52$ metros, redondeado a dos cifras decimales.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la cota superior y la cota inferior de $1\\text{ REC}$ en metros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La Gran Pirámide de Guiza tiene una base cuadrada con lados de longitud $440\\text{ REC}$ y una altura de $280\\text{ REC}$. Viktor supone que estas dos medidas son exactas y que la Gran Pirámide puede modelarse como una pirámide de base cuadrada con caras lisas.</p>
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
