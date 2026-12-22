import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Frecuencias acumuladas y diagrama de caja (naranjas)",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una muestra de $120$ naranjas se analiza para medir el contenido de vitamina C. La curva de frecuencias acumuladas que aparece a continuación representa el contenido de vitamina C (en miligramos) de estas naranjas.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="320" x-min="30" x-max="35" y-min="0" y-max="120"
            x-step="1" y-step="10" x-label="Contenido de vitamina C (miligramos)" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="30,30.5,31,31.5,31.9,32,32.5,33,33.1,33.5,34,34.5,35" y="0,3,8,18,30,34,60,85,90,101,110,116,120" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Dando la respuesta redondeando a un lugar decimal, <strong>escriba</strong> el valor de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) la mediana del contenido de vitamina C que tenían las naranjas de la muestra;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el primer cuartil;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) el tercer cuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <p style="margin-top: 0;">El contenido mínimo de vitamina C encontrado en las naranjas de la muestra fue de $30.1\\text{ miligramos}$. El contenido máximo de vitamina C encontrado en las naranjas de la muestra fue de $35.0\\text{ miligramos}$.</p>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(b) En la cuadrícula que aparece a continuación <strong>dibuje con precisión</strong> un diagrama de caja y bigotes para representar el contenido de vitamina C (en miligramos) correspondiente a esta muestra.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
        </div>
        <div class="diagrama-centro">
          <svg width="500" height="170" viewBox="0 0 500 170" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid2" width="7" height="7" patternUnits="userSpaceOnUse">
                <path d="M 7 0 L 0 0 0 7" fill="none" stroke="#cbd5e1" stroke-width="0.6"/>
              </pattern>
              <pattern id="grid2major" width="70" height="35" patternUnits="userSpaceOnUse">
                <rect width="70" height="35" fill="url(#grid2)"/>
                <path d="M 70 0 L 0 0 0 35" fill="none" stroke="#94a3b8" stroke-width="1"/>
              </pattern>
            </defs>
            <rect x="40" y="15" width="420" height="105" fill="url(#grid2major)" stroke="#64748b" stroke-width="1"/>
            <line x1="40" y1="120" x2="460" y2="120" stroke="#111" stroke-width="1.5"/>
            <g font-family="Arial, sans-serif" font-size="11" fill="#111" text-anchor="middle">
              <line x1="40" y1="120" x2="40" y2="126" stroke="#111"/><text x="40" y="140">30</text>
              <line x1="110" y1="120" x2="110" y2="126" stroke="#111"/><text x="110" y="140">31</text>
              <line x1="180" y1="120" x2="180" y2="126" stroke="#111"/><text x="180" y="140">32</text>
              <line x1="250" y1="120" x2="250" y2="126" stroke="#111"/><text x="250" y="140">33</text>
              <line x1="320" y1="120" x2="320" y2="126" stroke="#111"/><text x="320" y="140">34</text>
              <line x1="390" y1="120" x2="390" y2="126" stroke="#111"/><text x="390" y="140">35</text>
              <line x1="460" y1="120" x2="460" y2="126" stroke="#111"/><text x="460" y="140">36</text>
              <text x="250" y="160" font-size="12">Contenido de vitamina C (miligramos)</text>
            </g>
          </svg>
        </div>
        <div class="respuesta-label">Operaciones y respuestas para (a):</div>
        <tlacuache-renglon n="6" color="gray" alto="28"></tlacuache-renglon>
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
