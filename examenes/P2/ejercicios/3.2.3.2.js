import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Trigonometría en cuadrilátero, arco y sector circular",
    tipo: 1,
    puntos: 17,
    traza: "2022NOVAISL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un parque que está delimitado por una verja en forma de cuadrilátero $\\text{ABCD}$. Hay un camino recto que atraviesa el parque, desde $\\text{B}$ hasta $\\text{D}$.</p>
      <p style="text-align:center;">$\\text{AB} = 85\\text{ m}, \\; \\text{AD} = 85\\text{ m}, \\; \\text{BC} = 40\\text{ m}, \\; \\text{C}\\widehat{\\text{B}}\\text{D} = 41^\\circ, \\; \\text{B}\\widehat{\\text{C}}\\text{D} = 120^\\circ$</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Polígono ABCD -->
          <polygon points="45,115 135,28 205,82 148,205" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Camino recto BD (discontinuo) -->
          <line x1="135" y1="28" x2="148" y2="205" stroke="#111" stroke-width="1.3" stroke-dasharray="6,5"/>
          <!-- Vértices -->
          <circle cx="45" cy="115" r="2.5" fill="#111"/>
          <circle cx="135" cy="28" r="2.5" fill="#111"/>
          <circle cx="205" cy="82" r="2.5" fill="#111"/>
          <circle cx="148" cy="205" r="2.5" fill="#111"/>
          <!-- Arco ángulo 41° en B -->
          <path d="M 137.5,60 A 32,32 0 0,0 160,47" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco ángulo 120° en C -->
          <path d="M 183,65 A 28,28 0 0,0 193,107" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas vértices -->
          <text x="28" y="120">A</text>
          <text x="131" y="18">B</text>
          <text x="212" y="84">C</text>
          <text x="144" y="222">D</text>
          <!-- Etiquetas lados y ángulos -->
          <text x="72" y="66">85</text>
          <text x="80" y="172">85</text>
          <text x="172" y="50">40</text>
          <text x="140" y="53" font-size="11">41°</text>
          <text x="168" y="92" font-size="11">120°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor del ángulo $\\text{B}\\widehat{\\text{D}}\\text{C}$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, utilice el triángulo $\\text{BDC}$ para <strong>hallar</strong> la longitud del camino $\\text{BD}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor del ángulo $\\text{B}\\widehat{\\text{A}}\\text{D}$, redondeando la respuesta a cinco cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El valor del ángulo $\\text{B}\\widehat{\\text{A}}\\text{D}$, si lo redondeamos al número entero de grados más próximo, es $77^\\circ$. Utilice $\\text{B}\\widehat{\\text{A}}\\text{D} = 77^\\circ$ en los restantes apartados de la pregunta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área de la región que está delimitada por el camino $\\text{BD}$ y por las verjas $\\text{AB}$ y $\\text{AD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Una empresa de paisajismo propone un nuevo diseño para el parque. Las verjas $\\text{BC}$ y $\\text{CD}$ se sustituirían por una verja en forma de arco de circunferencia $\\text{BED}$ con centro en $\\text{A}$. Toda esta información aparece ilustrada en la siguiente figura.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Segmento circular sombreado (entre cuerda BD y arco BED con centro en A=(45,115), radio 125) -->
          <!-- A=(45,115), r=125; B a -44°: (45+90, 115-87)=(135,28); D a +44°: (135,202) -> ajustamos r=126 -->
          <path d="M 135,28 A 125,125 0 0,1 148,205 L 135,28 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Lados AB y AD -->
          <line x1="45" y1="115" x2="135" y2="28" stroke="#111" stroke-width="1.5"/>
          <line x1="45" y1="115" x2="148" y2="205" stroke="#111" stroke-width="1.5"/>
          <!-- Arco BED -->
          <path d="M 135,28 A 125,125 0 0,1 148,205" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Cuerda BD discontinua -->
          <line x1="135" y1="28" x2="148" y2="205" stroke="#111" stroke-width="1.3" stroke-dasharray="6,5"/>
          <!-- Vértices -->
          <circle cx="45" cy="115" r="2.5" fill="#111"/>
          <circle cx="135" cy="28" r="2.5" fill="#111"/>
          <circle cx="148" cy="205" r="2.5" fill="#111"/>
          <circle cx="163" cy="168" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="28" y="120">A</text>
          <text x="131" y="18">B</text>
          <text x="144" y="222">D</text>
          <text x="171" y="176">E</text>
          <text x="72" y="66">85</text>
          <text x="80" y="172">85</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> la distancia que hay entre $\\text{A}$ y $\\text{E}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el perímetro del parque propuesto ($\\text{ABED}$).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el área de la región sombreada del parque propuesto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
