import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen, generatriz y área lateral de un cono",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un tipo de caramelo se envasa en un cono circular recto que tiene un volumen de $100\\text{ cm}^3$ y una altura vertical de $8\\text{ cm}$.</p>

      <div class="diagrama-centro">
        <svg width="240" height="200" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <defs>
            <marker id="arr-cone" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#111"/>
            </marker>
          </defs>
          <!-- Elipse superior -->
          <ellipse cx="115" cy="30" rx="52" ry="18" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Lados del cono -->
          <line x1="63" y1="30" x2="115" y2="182" stroke="#111" stroke-width="1.4"/>
          <line x1="167" y1="30" x2="115" y2="182" stroke="#111" stroke-width="1.4"/>
          <!-- Radio r -->
          <line x1="115" y1="30" x2="167" y2="30" stroke="#111" stroke-width="1.1"/>
          <text x="140" y="24" text-anchor="middle" font-style="italic">r</text>
          <!-- Altura 8 cm -->
          <line x1="115" y1="30" x2="115" y2="182" stroke="#111" stroke-width="1.1" stroke-dasharray="6,5"/>
          <text x="110" y="106" text-anchor="end">8 cm</text>
          <!-- Generatriz l -->
          <line x1="178" y1="34" x2="127" y2="184" stroke="#111" stroke-width="1"/>
          <text x="157" y="114" text-anchor="start" font-style="italic">l</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el radio, $r$, de la base circular del cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la generatriz, $l$, del cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área de la superficie curva del cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
