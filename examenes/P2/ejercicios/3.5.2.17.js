import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Longitud de arco y área de segmento circular",
    tipo: 1,
    puntos: 6,
    traza: "2011NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la siguiente circunferencia de centro $O$ y radio $6.8\\text{ cm}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">La figura no está dibujada a escala</div>
        <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Sector sombreado (mayor) -->
          <path d="M 130 110 L 160 35 A 80 80 0 1 0 210 110 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>
          <!-- Sector blanco (menor) -->
          <path d="M 130 110 L 210 110 A 80 80 0 0 0 160 35 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Arco del ángulo theta -->
          <path d="M 152 110 A 22 22 0 0 0 138 90" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="115" y="116" font-family="Georgia, serif" font-size="14" font-style="italic">O</text>
          <text x="163" y="29" font-family="Georgia, serif" font-size="14">P</text>
          <text x="198" y="64" font-family="Georgia, serif" font-size="14">Q</text>
          <text x="215" y="115" font-family="Georgia, serif" font-size="14">R</text>
          <text x="162" y="125" font-family="Georgia, serif" font-size="13">6.8</text>
          <text x="148" y="103" font-family="Georgia, serif" font-size="14" font-style="italic">θ</text>
        </svg>
      </div>
      <p>La longitud del arco $PQR$ es $8.5\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $\\theta$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área de la región sombreada.</div>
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
