import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen de cilindro y esfera sumergida",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un contenedor cilíndrico de $8\\text{ cm}$ de radio se coloca sobre una superficie plana. El contenedor se llena de agua hasta una altura de $12\\text{ cm}$, tal y como se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="340" height="175" viewBox="0 0 340 175" xmlns="http://www.w3.org/2000/svg">
          <text x="230" y="22" font-family="Arial, sans-serif" font-size="11" font-weight="700">la figura no está</text>
          <text x="225" y="36" font-family="Arial, sans-serif" font-size="11" font-weight="700">dibujada a escala</text>
          <!-- Water fill -->
          <path d="M 70 95 L 70 145 A 60 18 0 0 0 190 145 L 190 95 A 60 18 0 0 1 70 95 Z" fill="#cbd5e1" stroke="none"/>
          <ellipse cx="130" cy="95" rx="60" ry="18" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>
          <!-- Cylinder outline -->
          <ellipse cx="130" cy="30" rx="60" ry="18" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="70" y1="30" x2="70" y2="145" stroke="#111" stroke-width="1.3"/>
          <line x1="190" y1="30" x2="190" y2="145" stroke="#111" stroke-width="1.3"/>
          <path d="M 70 145 A 60 18 0 0 0 190 145" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 70 145 A 60 18 0 0 1 190 145" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <!-- Radius 8 cm -->
          <line x1="130" y1="145" x2="190" y2="145" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
          <circle cx="130" cy="145" r="2" fill="#111"/>
          <text x="150" y="140" font-family="Georgia, serif" font-size="12">8 cm</text>
          <!-- Height 12 cm -->
          <line x1="208" y1="95" x2="208" y2="145" stroke="#111" stroke-width="1.2"/>
          <polygon points="208,95 204,102 212,102" fill="#111"/>
          <polygon points="208,145 204,138 212,138" fill="#111"/>
          <text x="216" y="124" font-family="Georgia, serif" font-size="12">12 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el volumen de agua que hay en el contenedor.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Una bola pesada de $2.9\\text{ cm}$ de radio se deja caer dentro del contenedor. Como resultado de ello, la altura del agua aumenta hasta alcanzar los $h\\text{ cm}$, tal y como se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="340" height="175" viewBox="0 0 340 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </radialGradient>
          </defs>
          <text x="230" y="22" font-family="Arial, sans-serif" font-size="11" font-weight="700">la figura no está</text>
          <text x="225" y="36" font-family="Arial, sans-serif" font-size="11" font-weight="700">dibujada a escala</text>
          <!-- Water fill (higher) -->
          <path d="M 70 78 L 70 145 A 60 18 0 0 0 190 145 L 190 78 A 60 18 0 0 1 70 78 Z" fill="#cbd5e1" stroke="none"/>
          <ellipse cx="130" cy="78" rx="60" ry="18" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>
          <!-- Cylinder outline -->
          <ellipse cx="130" cy="30" rx="60" ry="18" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="70" y1="30" x2="70" y2="145" stroke="#111" stroke-width="1.3"/>
          <line x1="190" y1="30" x2="190" y2="145" stroke="#111" stroke-width="1.3"/>
          <path d="M 70 145 A 60 18 0 0 0 190 145" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 70 145 A 60 18 0 0 1 190 145" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <!-- Heavy ball at bottom -->
          <circle cx="99" cy="136" r="22" fill="url(#ballGrad)" stroke="#111" stroke-width="1.2"/>
          <!-- Height h cm -->
          <line x1="208" y1="78" x2="208" y2="145" stroke="#111" stroke-width="1.2"/>
          <polygon points="208,78 204,85 212,85" fill="#111"/>
          <polygon points="208,145 204,138 212,138" fill="#111"/>
          <text x="216" y="116" font-family="Georgia, serif" font-style="italic" font-size="12">h</text>
          <text x="225" y="116" font-family="Georgia, serif" font-size="12">cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $h$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
