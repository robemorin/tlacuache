import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.1. Área superficial de cuerpos compuestos",
    titulo: "Área superficial de un envase cilíndrico",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El bote donde se venden unos aperitivos tiene forma cilíndrica. El diámetro de la base es igual a $7.84\\text{ cm}$. La altura del bote es igual a $23.4\\text{ cm}$. Esta información se muestra en la siguiente figura.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="240" height="205" viewBox="0 0 240 205" aria-label="Cilindro de diámetro 7.84 cm y altura 23.4 cm">
          <ellipse cx="95" cy="24" rx="34" ry="9" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="61" y1="24" x2="61" y2="165" stroke="#111" stroke-width="1.4"/>
          <line x1="129" y1="24" x2="129" y2="165" stroke="#111" stroke-width="1.4"/>
          <path d="M 61 165 A 34 9 0 0 0 129 165" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Cota altura -->
          <line x1="152" y1="24" x2="152" y2="165" stroke="#111" stroke-width="1.2"/>
          <polygon points="152,24 148,32 156,32" fill="#111"/>
          <polygon points="152,165 148,157 156,157" fill="#111"/>
          <text x="160" y="99" font-family="Georgia, serif" font-size="13">23.4 cm</text>
          <!-- Cota diámetro -->
          <line x1="61" y1="184" x2="129" y2="184" stroke="#111" stroke-width="1.2"/>
          <polygon points="61,184 69,180 69,188" fill="#111"/>
          <polygon points="129,184 121,180 121,188" fill="#111"/>
          <text x="95" y="201" text-anchor="middle" font-family="Georgia, serif" font-size="13">7.84 cm</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong> el radio, en $\\text{cm}$, de la base del bote.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el área de la base del bote.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Dan tiene previsto pintar la superficie curva y la base del bote.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Calcule</strong> el área que va a pintar.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
