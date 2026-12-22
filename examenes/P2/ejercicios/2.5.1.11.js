import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Ángulos de elevación y modelo sinusoidal de un molino",
    tipo: 1,
    puntos: 13,
    traza: "2021MAYAASL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 13]</span>
    </div>

    <p><strong>${i}.</strong> 
      Las seis palas de un molino de viento giran alrededor de un punto central $\\text{C}$. Los puntos $\\text{A}$ y $\\text{B}$ y la base del molino están en una superficie horizontal, tal y como se muestra en la siguiente figura.
    </p>

    <div class="figura-box">
      <svg width="420" height="230" viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Superficie horizontal -->
        <line x1="30" y1="190" x2="390" y2="190" stroke="#111" stroke-width="1.5"/>
        <!-- Torre del molino -->
        <polygon points="244,190 256,190 252,85 248,85" fill="#222"/>
        <!-- Palas del molino (6 palas desde C=(250,85), radio 72) -->
        <!-- Pala destacada CD -->
        <line x1="250" y1="85" x2="320" y2="72" stroke="#111" stroke-width="2.4"/>
        <!-- Otras 5 palas -->
        <line x1="250" y1="85" x2="275" y2="18" stroke="#666" stroke-width="1.8"/>
        <line x1="250" y1="85" x2="205" y2="30" stroke="#666" stroke-width="1.8"/>
        <line x1="250" y1="85" x2="180" y2="98" stroke="#666" stroke-width="1.8"/>
        <line x1="250" y1="85" x2="225" y2="152" stroke="#666" stroke-width="1.8"/>
        <line x1="250" y1="85" x2="295" y2="140" stroke="#666" stroke-width="1.8"/>
        <!-- Puntos C y D -->
        <circle cx="250" cy="85" r="3.5" fill="#111"/>
        <circle cx="320" cy="72" r="2.8" fill="#111"/>
        <text x="258" y="80" font-family="Georgia, serif" font-size="14">C</text>
        <text x="325" y="70" font-family="Georgia, serif" font-size="14">D</text>
        <!-- Flecha de giro -->
        <path d="M 288 26 A 65 65 0 0 1 314 58" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="4,3"/>
        <polygon points="314,58 308,52 316,50" fill="#555"/>
        <!-- Puntos A y B -->
        <circle cx="70" cy="190" r="2.8" fill="#111"/>
        <circle cx="175" cy="190" r="2.8" fill="#111"/>
        <text x="63" y="182" font-family="Georgia, serif" font-size="14">A</text>
        <text x="170" y="182" font-family="Georgia, serif" font-size="14">B</text>
        <!-- Línea de visión A a C -->
        <line x1="70" y1="190" x2="250" y2="85" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
        <!-- Arco del ángulo 0.6 rad en A -->
        <path d="M 118 190 A 48 48 0 0 0 111 166" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="92" y="184" font-family="Georgia, serif" font-size="13">0.6</text>
        <!-- Cota 12 m -->
        <line x1="70" y1="204" x2="250" y2="204" stroke="#111" stroke-width="1" stroke-dasharray="5,3"/>
        <polygon points="70,204 77,201 77,207" fill="#111"/>
        <polygon points="250,204 243,201 243,207" fill="#111"/>
        <text x="145" y="220" font-family="Georgia, serif" font-size="13">12 m</text>
      </svg>
    </div>

    <p>Desde el punto $\\text{A}$, el ángulo de elevación del punto $\\text{C}$ es de $0.6$ radianes.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> Sabiendo que el punto $\\text{A}$ se encuentra a $12$ metros de la base del molino de viento, <strong>halle</strong> la altura del punto $\\text{C}$ sobre la superficie.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>Un observador camina $7$ metros desde el punto $\\text{A}$, hasta llegar al punto $\\text{B}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el ángulo de elevación del punto $\\text{C}$ desde el punto $\\text{B}$.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>
      El observador sigue caminando hasta que se encuentra justo debajo del punto $\\text{C}$. El observador mide $1.8$ metros de alto y, al ir girando las palas del molino de viento, el extremo de cada pala pasa $2.5$ metros por encima de su cabeza.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> la longitud de cada pala del molino de viento.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>
      Una de las palas se pinta de un color distinto a las otras. El extremo de esta pala se rotula como punto $\\text{D}$. La altura ($h$ metros) del punto $\\text{D}$ sobre la superficie se puede modelizar mediante la función $h(t) = p\\cos\\left(\\dfrac{3\\pi}{10}t\\right) + q$, donde $t$ está en segundos y $p, q \\in \\mathbb{R}$.
    </p>
    <p>Cuando $t = 0$, el punto $\\text{D}$ se encuentra a su máxima altura.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Halle</strong> el valor de $p$ y el valor de $q$.</div>
      <span class="puntos">[4]</span>
    </div>

    <p>Si el observador se queda de pie justo debajo del punto $\\text{C}$ durante un minuto, el punto $\\text{D}$ pasará $n$ veces por encima de su cabeza.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <strong>Halle</strong> el valor de $n$.</div>
      <span class="puntos">[3]</span>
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
