import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Sector circular, área de triángulo y regla del seno",
    tipo: 1,
    puntos: 14,
    traza: "2021MAYAASL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 14]</span>
    </div>

    <p><strong>${i}.</strong> Dos vallas rectas se encuentran en el punto $\\text{A}$ y entre ellas hay un campo.</p>
    <p>
      Un caballo está atado a un poste, $\\text{P}$, mediante una cuerda de longitud $r$ metros. El punto $\\text{D}$ está en una valla y el punto $\\text{E}$ está en la otra, de modo que $\\text{PD} = \\text{PE} = \\text{PA} = r$ y $\\text{D}\\widehat{\\text{P}}\\text{E} = \\theta$ radianes. Esto se muestra en el siguiente diagrama.
    </p>

    <div class="figura-box">
      <svg width="310" height="230" viewBox="0 0 310 230" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Valla izquierda desde A=(230,25) pasando por P=(170,80) y D=(110,135) -->
        <line x1="230" y1="25" x2="110" y2="135" stroke="#111" stroke-width="1.5"/>
        <line x1="110" y1="135" x2="60" y2="181" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Valla derecha desde A=(230,25) pasando por E=(196,158) -->
        <line x1="230" y1="25" x2="196" y2="158" stroke="#111" stroke-width="1.5"/>
        <line x1="196" y1="158" x2="182" y2="212" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Segmento PE (discontinuo) -->
        <line x1="170" y1="80" x2="196" y2="158" stroke="#555" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Arco DE de radio r=82 centrado en P=(170,80) -->
        <path d="M 110 135 A 82 82 0 0 0 196 158" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Arco del ángulo theta -->
        <path d="M 155 94 A 20 20 0 0 0 176 99" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Puntos -->
        <circle cx="230" cy="25" r="3" fill="#111"/>
        <circle cx="170" cy="80" r="3" fill="#111"/>
        <circle cx="110" cy="135" r="3" fill="#111"/>
        <circle cx="196" cy="158" r="3" fill="#111"/>
        <!-- Etiquetas -->
        <text x="237" y="29" font-family="Georgia, serif" font-size="14">A</text>
        <text x="160" y="72" font-family="Georgia, serif" font-size="14">P</text>
        <text x="95" y="132" font-family="Georgia, serif" font-size="14">D</text>
        <text x="204" y="162" font-family="Georgia, serif" font-size="14">E</text>
        <text x="196" y="64" font-family="Georgia, serif" font-size="13" font-style="italic">r</text>
        <text x="135" y="118" font-family="Georgia, serif" font-size="13" font-style="italic">r</text>
        <text x="188" y="122" font-family="Georgia, serif" font-size="13" font-style="italic">r</text>
        <text x="160" y="112" font-family="Georgia, serif" font-size="13" font-style="italic">θ</text>
      </svg>
    </div>

    <p>La longitud del arco $\\text{DE}$ mostrado en el diagrama es $28\\text{ m}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Escriba</strong> una expresión para $r$ en función de $\\theta$.</div>
      <span class="puntos">[1]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Muestre que</strong> el área del campo que puede alcanzar el caballo es $\\dfrac{392}{\\theta^2}(\\theta + \\sin\\theta)$.</div>
      <span class="puntos">[4]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> El área del campo que puede alcanzar el caballo es $460\\text{ m}^2$. <strong>Halle</strong> el valor de $\\theta$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>A partir de lo anterior, halle</strong> la medida de $\\text{D}\\widehat{\\text{A}}\\text{E}$.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>Se va a construir una nueva valla entre los puntos $\\text{B}$ y $\\text{C}$ que cercará el campo, tal y como se muestra en el siguiente diagrama.</p>

    <div class="figura-box">
      <svg width="310" height="220" viewBox="0 0 310 220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Flecha Norte en A=(220,45) -->
        <line x1="220" y1="45" x2="220" y2="12" stroke="#111" stroke-width="1.2"/>
        <polygon points="220,12 217,19 223,19" fill="#111"/>
        <text x="226" y="20" font-family="Georgia, serif" font-size="13">N</text>
        <!-- Valla izquierda A=(220,45) a C=(90,170) -->
        <line x1="220" y1="45" x2="60" y2="199" stroke="#111" stroke-width="1.5"/>
        <!-- Valla derecha A=(220,45) a B=(196,170) -->
        <line x1="220" y1="45" x2="188" y2="210" stroke="#111" stroke-width="1.5"/>
        <!-- Nueva valla BC horizontal -->
        <line x1="90" y1="170" x2="196" y2="170" stroke="#555" stroke-width="1.2" stroke-dasharray="5,3"/>
        <!-- Cota 800 m -->
        <line x1="212" y1="38" x2="84" y2="161" stroke="#111" stroke-width="1"/>
        <polygon points="212,38 205,41 209,45" fill="#111"/>
        <polygon points="84,161 91,158 87,154" fill="#111"/>
        <text x="118" y="96" font-family="Georgia, serif" font-size="13">800 m</text>
        <!-- Puntos -->
        <circle cx="220" cy="45" r="3" fill="#111"/>
        <circle cx="196" cy="170" r="3" fill="#111"/>
        <circle cx="90" cy="170" r="3" fill="#111"/>
        <!-- Etiquetas -->
        <text x="227" y="48" font-family="Georgia, serif" font-size="14">A</text>
        <text x="204" y="174" font-family="Georgia, serif" font-size="14">B</text>
        <text x="93" y="187" font-family="Georgia, serif" font-size="14">C</text>
        <text x="132" y="186" font-family="Georgia, serif" font-size="13">valla</text>
      </svg>
    </div>

    <p>El punto $\\text{C}$ está exactamente al oeste de $\\text{B}$ y $\\text{AC} = 800\\text{ m}$. El rumbo de $\\text{B}$ desde $\\text{A}$ es $195^\\circ$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span></div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> <strong>Halle</strong> la medida de $\\text{A}\\widehat{\\text{B}}\\text{C}$.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Halle</strong> la longitud de la nueva valla que se requiere.</div>
      <span class="puntos">[5]</span>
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
