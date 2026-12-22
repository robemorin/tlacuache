import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal y recta en borde dentado de una sierra",
    tipo: 1,
    puntos: 17,
    traza: "2017NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>Nota: En esta pregunta, las distancias están dadas en milímetros.</strong></p>
    <p>Sea $f(x) = x + a\\operatorname{sen}\\left(x - \\dfrac{\\pi}{2}\\right) + a$, para $x \\ge 0$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $f(2\\pi) = 2\\pi$.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <p>El gráfico de $f$ pasa por el origen. Sea $\\text{P}_k$ cualquier punto del gráfico de $f$ cuya coordenada $x$ es $2k\\pi$, donde $k \\in \\mathbb{N}$. Una recta $L$ pasa por todos los puntos $\\text{P}_k$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        (b)
        <div class="subapartado">(i) <strong>Halle</strong> las coordenadas de $\\text{P}_0$ y las de $\\text{P}_1$.</div>
        <div class="subapartado">(ii) <strong>Halle</strong> la ecuación de $L$.</div>
      </div>
      <div class="apartado-pts">[6]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> la distancia entre las coordenadas $x$ de $\\text{P}_k$ y $\\text{P}_{k+1}$ es igual a $2\\pi$.</div>
      <div class="apartado-pts">[2]</div>
    </div>

    <p>La Figura 1 muestra el dibujo de una sierra. La longitud del borde dentado de la sierra es la distancia $\\text{AB}$.</p>
    <div class="no-escala">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <div style="font-family:Arial,sans-serif; font-size:0.88rem; margin-bottom:4px;">Figura 1</div>
      <svg width="260" height="130" viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg">
        <!-- Hoja de sierra -->
        <path d="M 45,105 L 60,120 L 185,55 L 160,20 Z" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Borde dentado AB -->
        <polyline points="45,105 50,97 56,99 61,91 67,93 72,85 78,87 83,79 89,81 94,73 100,75 105,67 111,69 116,61 122,63 127,55 133,57 138,49 144,51 149,43 155,45 160,37" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Mango -->
        <path d="M 160,20 L 210,12 Q 220,12 218,24 L 214,48 Q 224,58 210,62 L 185,55 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
        <path d="M 186,25 L 204,22 L 200,46 L 184,44 Z" fill="#fff" stroke="#111" stroke-width="1.1"/>
        <!-- Agujero -->
        <circle cx="60" cy="108" r="3" fill="none" stroke="#111" stroke-width="1"/>
        <text x="30" y="108" font-family="Georgia, serif" font-size="13">A</text>
        <text x="150" y="16" font-family="Georgia, serif" font-size="13">B</text>
      </svg>
    </div>

    <p>Dicho borde dentado se puede modelizar utilizando el gráfico de $f$ y la recta $L$. La Figura 2 representa este modelo.</p>
    <div class="no-escala">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <div style="font-family:Arial,sans-serif; font-size:0.88rem; margin-bottom:4px;">Figura 2</div>
      <svg width="300" height="230" viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg">
        <!-- Ejes -->
        <line x1="50" y1="200" x2="275" y2="200" stroke="#111" stroke-width="1.3"/>
        <polyline points="268,195 275,200 268,205" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="50" y1="205" x2="50" y2="20" stroke="#111" stroke-width="1.3"/>
        <polyline points="45,27 50,20 55,27" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Recta L (y = x) -->
        <line x1="50" y1="200" x2="230" y2="20" stroke="#111" stroke-width="1.3"/>
        <!-- Diente sombreado entre Pk (170,80) y Pk+1 (195,55) -->
        <path d="M 170,80 Q 175,45 195,55 Z" fill="#b0b5bc" stroke="none"/>
        <!-- Curva f con dientes -->
        <path d="M 50,200 Q 55,165 75,175 Q 80,140 100,150 Q 105,115 125,125 Q 130,90 150,100 Q 155,65 170,80 Q 175,45 195,55 Q 200,20 220,30" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Etiquetas -->
        <text x="36" y="25" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
        <text x="278" y="204" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
        <text x="125" y="218" font-family="Arial, sans-serif" font-size="11">distancia (en mm)</text>
        <text x="20" y="120" font-family="Arial, sans-serif" font-size="11" transform="rotate(-90 20,120)" text-anchor="middle">distancia (en mm)</text>
        <text x="220" y="22" font-family="Georgia, serif" font-style="italic" font-size="13">f</text>
        <text x="234" y="34" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
        <text x="132" y="62" font-family="Arial, sans-serif" font-size="11">diente</text>
        <text x="176" y="92" font-family="Georgia, serif" font-size="12">P<tspan dy="3" font-size="9">k</tspan></text>
        <text x="202" y="68" font-family="Georgia, serif" font-size="12">P<tspan dy="3" font-size="9">k+1</tspan></text>
      </svg>
    </div>

    <p>La parte sombreada del gráfico se denomina diente. Un diente se representa mediante la región delimitada por el gráfico de $f$ y la recta $L$, entre $\\text{P}_k$ y $\\text{P}_{k+1}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(d) Una sierra dada tiene un borde dentado de $300\\text{ mm}$ de longitud. <strong>Halle</strong> el número de dientes completos que tiene esta sierra.</div>
      <div class="apartado-pts">[6]</div>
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
