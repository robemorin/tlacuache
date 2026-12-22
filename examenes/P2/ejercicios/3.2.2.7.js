import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y caso ambiguo en línea costera",
    tipo: 1,
    puntos: 13,
    traza: "2015MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">SECCIÓN B</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas aparte. Comience cada pregunta en una página nueva.</p>

    <p>El siguiente diagrama muestra una línea costera recta, con una tienda de suministros en $\\text{S}$, un pueblo en $\\text{T}$ y una isla $\\text{L}$.</p>

    <div class="figura">
      <svg width="520" height="145" viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg">
        <!-- Costa -->
        <line x1="30" y1="115" x2="490" y2="115" stroke="#111" stroke-width="1.4"/>
        <!-- Segmento SL -->
        <line x1="380" y1="115" x2="150" y2="31" stroke="#111" stroke-width="1.4"/>
        <!-- Puntos -->
        <circle cx="150" cy="31" r="2.5" fill="#111"/>
        <circle cx="380" cy="115" r="2.5" fill="#111"/>
        <circle cx="470" cy="115" r="2.5" fill="#111"/>
        <!-- Arco de 20 grados -->
        <path d="M 332 115 A 48 48 0 0 1 335 98.5" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="336" y="111" font-family="Georgia, serif" font-size="13">20°</text>
        <!-- Etiquetas -->
        <text x="145" y="23" font-family="Georgia, serif" font-size="14">L</text>
        <text x="376" y="133" font-family="Georgia, serif" font-size="14">S</text>
        <text x="466" y="133" font-family="Georgia, serif" font-size="14">T</text>
        <text x="110" y="133" font-family="Georgia, serif" font-size="13">Línea costera</text>
      </svg>
    </div>

    <p>Un barco entrega suministros a la isla. El barco sale de $\\text{S}$ y navega hacia la isla. Su trayectoria forma un ángulo de $20^\\circ$ con la línea costera.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; El barco navega a $6\\text{ km}$ por hora y llega a $\\text{L}$ después de $1.5$ horas. <strong>Halle</strong> la distancia de $\\text{S}$ a $\\text{L}$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <p>Se decide cambiar la ubicación de la tienda de suministros de modo que su distancia a $\\text{L}$ sea de $5\\text{ km}$. El siguiente diagrama muestra las dos ubicaciones posibles $\\text{P}$ y $\\text{Q}$ para la tienda de suministros.</p>

    <div class="figura">
      <svg width="520" height="145" viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg">
        <!-- Costa -->
        <line x1="30" y1="115" x2="490" y2="115" stroke="#111" stroke-width="1.4"/>
        <!-- Segmentos SL, PL, QL -->
        <line x1="380" y1="115" x2="150" y2="31" stroke="#111" stroke-width="1.4"/>
        <line x1="58" y1="115" x2="150" y2="31" stroke="#111" stroke-width="1.4"/>
        <line x1="242" y1="115" x2="150" y2="31" stroke="#111" stroke-width="1.4"/>
        <!-- Puntos -->
        <circle cx="150" cy="31" r="2.5" fill="#111"/>
        <circle cx="58" cy="115" r="2.5" fill="#111"/>
        <circle cx="242" cy="115" r="2.5" fill="#111"/>
        <circle cx="380" cy="115" r="2.5" fill="#111"/>
        <circle cx="470" cy="115" r="2.5" fill="#111"/>
        <!-- Arco de 20 grados -->
        <path d="M 332 115 A 48 48 0 0 1 335 98.5" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="336" y="111" font-family="Georgia, serif" font-size="13">20°</text>
        <!-- Etiquetas -->
        <text x="145" y="23" font-family="Georgia, serif" font-size="14">L</text>
        <text x="53" y="133" font-family="Georgia, serif" font-size="14">P</text>
        <text x="237" y="133" font-family="Georgia, serif" font-size="14">Q</text>
        <text x="376" y="133" font-family="Georgia, serif" font-size="14">S</text>
        <text x="466" y="133" font-family="Georgia, serif" font-size="14">T</text>
        <text x="110" y="133" font-family="Georgia, serif" font-size="13">Línea costera</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> la medida de $\\text{S}\\widehat{\\text{P}}\\text{L}$ y de $\\text{S}\\widehat{\\text{Q}}\\text{L}$.</div>
      <div class="inciso-puntos">[5]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; El pueblo quiere que la nueva tienda de suministros esté lo más cerca posible del pueblo.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) &nbsp; <strong>Indique</strong> cuál de los puntos $\\text{P}$ o $\\text{Q}$ se elige para la nueva tienda de suministros.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> la distancia entre la antigua tienda de suministros y la nueva.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\text{SL} = 6 \\times 1.5 = 9\\text{ km}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Teorema del seno: $\\frac{\\sin\\theta}{9} = \\frac{\\sin 20^\\circ}{5} \\Rightarrow \\theta = 37.9981^\\circ \\Rightarrow \\text{S}\\widehat{\\text{P}}\\text{L} = 38.0^\\circ$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Ángulo suplementario: $180^\\circ - 37.9981^\\circ = 142.001^\\circ \\Rightarrow \\text{S}\\widehat{\\text{Q}}\\text{L} = 142^\\circ$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(i) La nueva tienda está en $\\text{Q}$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(ii) $\\text{S}\\widehat{\\text{L}}\\text{Q} = 180^\\circ - 20^\\circ - 142.001^\\circ = 17.998^\\circ$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Teorema del seno (o coseno): $\\frac{\\text{SQ}}{\\sin 17.998^\\circ} = \\frac{5}{\\sin 20^\\circ} \\Rightarrow \\text{SQ} = 4.51708 \\Rightarrow 4.52\\text{ km}$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [Total: 13]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
