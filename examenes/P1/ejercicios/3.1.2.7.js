import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen y precio proporcional de latas de atún",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El atún de la marca <em>FreshWave</em> se vende en latas con forma de ortoedro de $8\\text{ cm}$ de largo, $5\\text{ cm}$ de ancho y $3.5\\text{ cm}$ de alto. El atún de la marca <em>HappyFin</em> se vende en latas cilíndricas de $7\\text{ cm}$ de diámetro y $4\\text{ cm}$ de altura.</p>
      <div class="diagrama-centro">
        <svg width="460" height="125" viewBox="0 0 460 125" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 13px;">
          <text x="450" y="15" text-anchor="end" font-style="italic" font-size="12">el diagrama no está a escala</text>
          <!-- Ortoedro FreshWave -->
          <polygon points="50,55 170,55 198,35 78,35" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <rect x="50" y="55" width="120" height="50" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="170,55 198,35 198,85 170,105" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>
          <text x="110" y="85" text-anchor="middle">FreshWave</text>
          <!-- Cilindro HappyFin -->
          <ellipse cx="335" cy="42" rx="60" ry="15" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <path d="M 275,42 L 275,92 A 60,15 0 0,0 395,92 L 395,42" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <ellipse cx="335" cy="42" rx="60" ry="15" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="335" y="80" text-anchor="middle">HappyFin</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el volumen, en $\\text{cm}^3$, de una lata de atún</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <em>FreshWave</em>;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <em>HappyFin</em>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>El precio del atún por $\\text{cm}^3$ es el mismo para ambas marcas. Una lata de atún <em>FreshWave</em> cuesta $90$ centavos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el precio, en centavos, de una lata de atún <em>HappyFin</em>.</div>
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
