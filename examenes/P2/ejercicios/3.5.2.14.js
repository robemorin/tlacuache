import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Cuerda por regla del coseno y área de sector mayor",
    tipo: 1,
    puntos: 7,
    traza: "2009MAYMSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La circunferencia que se muestra tiene centro $\\text{O}$ y radio $3.9\\text{ cm}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">La figura no está dibujada a escala</div>
        <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg">
          <!--
            Centro O = (130, 115), Radio r = 90
            Ángulo AOB = 1.8 rad => +-0.9 rad respecto al eje horizontal derecho
            cos(0.9) = 0.6216, sin(0.9) = 0.7833
            A = (130 + 90*0.6216, 115 - 90*0.7833) = (185.94, 44.50)
            B = (130 + 90*0.6216, 115 + 90*0.7833) = (185.94, 185.50)
          -->
          <!-- Sector sombreado mayor (de A en sentido antihorario hasta B) -->
          <path d="M 130 115 L 185.94 44.50 A 90 90 0 1 0 185.94 185.50 Z" fill="#c0c4cc" stroke="#111" stroke-width="1.6"/>
          <!-- Arco menor (de A en sentido horario hasta B) -->
          <path d="M 185.94 44.50 A 90 90 0 0 1 185.94 185.50" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Cuerda AB -->
          <line x1="185.94" y1="44.50" x2="185.94" y2="185.50" stroke="#111" stroke-width="1.5"/>
          <!-- Arco del ángulo 1.8 -->
          <path d="M 148.6 91.5 A 30 30 0 0 1 148.6 138.5" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="114" y="120" font-family="Georgia, serif" font-size="14" fill="#111">O</text>
          <text x="190" y="40" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="190" y="198" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="142" y="77" font-family="Georgia, serif" font-size="13" fill="#111">3.9</text>
          <text x="145" y="119" font-family="Georgia, serif" font-size="13" fill="#111">1.8</text>
        </svg>
      </div>

      <p>Los puntos $\\text{A}$ y $\\text{B}$ pertenecen a la circunferencia y el ángulo $\\text{A}\\hat{\\text{O}}\\text{B}$ es $1.8$ radianes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{AB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área de la región sombreada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
