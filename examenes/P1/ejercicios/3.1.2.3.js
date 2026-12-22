import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen y masa de cuerpo compuesto (semiesfera y ortoedro)",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un pisapapeles de cristal sólido consta de una semiesfera de $6\\text{ cm}$ de diámetro situada encima de un ortoedro de base cuadrada de $6\\text{ cm}$ de longitud, tal y como se muestra en la figura.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>

      <div class="diagrama-centro">
        <svg width="260" height="190" viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="hemiGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#f1f5f9"/>
              <stop offset="60%" stop-color="#94a3b8"/>
              <stop offset="100%" stop-color="#475569"/>
            </radialGradient>
          </defs>
          <!-- Cara superior del ortoedro -->
          <polygon points="45,85 115,65 215,85 145,105" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <!-- Cara izquierda del ortoedro -->
          <polygon points="45,85 145,105 145,165 45,145" fill="#64748b" stroke="#111" stroke-width="1.2"/>
          <!-- Cara derecha del ortoedro -->
          <polygon points="145,105 215,85 215,145 145,165" fill="#94a3b8" stroke="#111" stroke-width="1.2"/>

          <!-- Semiesfera encima -->
          <path d="M 75,85 A 55,55 0 0,1 185,85 C 185,96 75,96 75,85 Z" fill="url(#hemiGrad)" stroke="#111" stroke-width="1.2"/>

          <!-- Cotas -->
          <!-- 6 izquierda -->
          <line x1="42" y1="152" x2="138" y2="171" stroke="#111" stroke-width="1"/>
          <text x="82" y="176" font-family="Georgia, serif" font-size="13" text-anchor="middle">6</text>
          <!-- 6 derecha -->
          <line x1="152" y1="171" x2="218" y2="152" stroke="#111" stroke-width="1"/>
          <text x="190" y="176" font-family="Georgia, serif" font-size="13" text-anchor="middle">6</text>
          <!-- x altura -->
          <line x1="226" y1="85" x2="226" y2="145" stroke="#111" stroke-width="1"/>
          <line x1="222" y1="85" x2="230" y2="85" stroke="#111" stroke-width="1"/>
          <line x1="222" y1="145" x2="230" y2="145" stroke="#111" stroke-width="1"/>
          <text x="238" y="120" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
        </svg>
      </div>

      <p>La altura del ortoedro, $x\\text{ cm}$, es igual a la altura de la semiesfera.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $x$.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> el volumen del pisapapeles.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>$1\\text{ cm}^3$ de cristal tiene una masa de $2.56$ gramos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la masa, en gramos, del pisapapeles.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="9" color="gray" alto="27"></tlacuache-renglon>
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
