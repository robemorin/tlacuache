import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Cuerda y área de sector circular mayor en radianes",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra un círculo de $5$ metros de radio y con centro en $O$.</p>
      <p>Los puntos $A$ y $B$ pertenecen a la circunferencia y $A\\hat{O}B = 1.9$ radianes.</p>

      <div class="figura-box">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="240" height="210" viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Círculo con centro O, puntos A y B en la circunferencia, ángulo AOB de 1.9 radianes y sector mayor sombreado">
          <!-- Sector mayor sombreado: centro (120,105), radio 82, A en -54.4° (167.7, 38.3), B en +54.4° (167.7, 171.7) -->
          <path d="M 120 105 L 167.7 171.7 A 82 82 0 1 1 167.7 38.3 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Circunferencia -->
          <circle cx="120" cy="105" r="82" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Radios OA, OB y cuerda AB -->
          <line x1="120" y1="105" x2="167.7" y2="38.3" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="105" x2="167.7" y2="171.7" stroke="#111" stroke-width="1.3"/>
          <line x1="167.7" y1="38.3" x2="167.7" y2="171.7" stroke="#111" stroke-width="1.3"/>
          <!-- Arco del ángulo 1.9 -->
          <path d="M 131.6 88.7 A 20 20 0 0 1 131.6 121.3" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="102" y="110" font-family="Georgia, serif" font-size="14">O</text>
          <text x="172" y="36" font-family="Georgia, serif" font-size="14">A</text>
          <text x="172" y="183" font-family="Georgia, serif" font-size="14">B</text>
          <text x="137" y="110" font-family="Georgia, serif" font-size="13">1.9</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> la longitud de la cuerda $[AB]$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el área del sector circular sombreado.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
