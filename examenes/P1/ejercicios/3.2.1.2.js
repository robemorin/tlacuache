import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.1. Razones trigonométricas en triángulos rectángulos",
    titulo: "Trigonometría 3D en pista de esquí (prisma triangular)",
    tipo: 1,
    puntos: 5,
    traza: "2022NOVAIHL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una pista de esquí artificial se puede modelar como un prisma triangular, tal como se muestra en el diagrama. El rectángulo $\\text{ABCD}$ es horizontal y el rectángulo $\\text{CDEF}$ es vertical.</p>

    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="420" height="205" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
        <!-- Aristas del prisma triangular -->
        <!-- Base ABCD: A(65,170), B(265,170), C(335,115), D(135,115) -->
        <!-- Arista superior EF: E(135,30), F(335,30) -->
        <line x1="65" y1="170" x2="265" y2="170" stroke="#111" stroke-width="1.5"/>
        <line x1="265" y1="170" x2="335" y2="115" stroke="#111" stroke-width="1.5"/>
        <line x1="335" y1="115" x2="135" y2="115" stroke="#111" stroke-width="1.3"/>
        <line x1="135" y1="115" x2="65" y2="170" stroke="#111" stroke-width="1.3"/>
        <line x1="135" y1="30" x2="335" y2="30" stroke="#111" stroke-width="1.5"/>
        <line x1="135" y1="30" x2="135" y2="115" stroke="#111" stroke-width="1.3"/>
        <line x1="335" y1="30" x2="335" y2="115" stroke="#111" stroke-width="1.5"/>
        <line x1="135" y1="30" x2="65" y2="170" stroke="#111" stroke-width="1.5"/>
        <line x1="335" y1="30" x2="265" y2="170" stroke="#111" stroke-width="1.5"/>
        <!-- Ángulo recto en D (entre ED y DA) -->
        <polyline points="135,98 122,108 122,125" fill="none" stroke="#111" stroke-width="1"/>
        <!-- Arco del ángulo FBC = 21° -->
        <path d="M 281,138 A 36,36 0 0,1 294,147" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Puntos -->
        <circle cx="65" cy="170" r="2.2" fill="#111"/>
        <circle cx="265" cy="170" r="2.2" fill="#111"/>
        <circle cx="335" cy="115" r="2.2" fill="#111"/>
        <circle cx="135" cy="115" r="2.2" fill="#111"/>
        <circle cx="135" cy="30" r="2.2" fill="#111"/>
        <circle cx="335" cy="30" r="2.2" fill="#111"/>
        <!-- Etiquetas -->
        <text x="52" y="182" font-family="Georgia, serif" font-size="14">A</text>
        <text x="268" y="185" font-family="Georgia, serif" font-size="14">B</text>
        <text x="342" y="119" font-family="Georgia, serif" font-size="14">C</text>
        <text x="141" y="111" font-family="Georgia, serif" font-size="14">D</text>
        <text x="122" y="24" font-family="Georgia, serif" font-size="14">E</text>
        <text x="338" y="24" font-family="Georgia, serif" font-size="14">F</text>
        <text x="158" y="188" font-family="Georgia, serif" font-size="13">44</text>
        <text x="343" y="76" font-family="Georgia, serif" font-size="13">17</text>
        <text x="292" y="138" font-family="Georgia, serif" font-size="12">21°</text>
      </svg>
    </div>

    <p>La altura máxima de la pista de esquí, $\\text{CF}$, es de $17$ metros y el ángulo de mayor pendiente de la pista, $\\text{F}\\widehat{\\text{B}}\\text{C}$, es de $21^{\\circ}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Calcule</strong> la longitud de $[\\text{BF}]$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <p>El ancho de la base de la pista de esquí, $\\text{AB}$, es de $44$ metros. Mayumi esquía en línea recta, partiendo desde el punto $\\text{E}$ y terminando en la base de la pista de esquí.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> el valor del ángulo de menor pendiente con el que Mayumi puede esquiar.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
