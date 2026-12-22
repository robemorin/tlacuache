import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo cosenoidal de resorte, periodo y probabilidad",
    tipo: 1,
    puntos: 13,
    traza: "2023MAYAASL02-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="aviso-hoja-aparte">No escriba soluciones en esta página.</div>
    <div class="max-mark">[Puntuación máxima: 13]</div>
    </div>

    <p><strong>${i}.</strong> Un peso suspendido de un resorte se jala hacia abajo y se suelta, de modo que se mueve verticalmente hacia arriba y hacia abajo.</p>
    <p>La altura, $H$ metros, de la base del peso sobre el suelo puede modelizarse mediante la función $H(t) = a\\cos(7.8t) + b$, para $a, b \\in \\mathbb{R}$ y $0 \\le t \\le 10$, donde $t$ es el tiempo en segundos transcurrido desde que se suelta el peso.</p>

    <div class="diagrama-centro">
      <svg width="240" height="150" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Techo -->
        <line x1="80" y1="10" x2="160" y2="10" stroke="#111" stroke-width="1.6"/>
        <!-- Resorte -->
        <path d="M 120 10 L 120 20
                 C 138 22, 138 30, 120 32
                 C 102 34, 102 26, 120 28
                 C 138 30, 138 40, 120 42
                 C 102 44, 102 36, 120 38
                 C 138 40, 138 50, 120 52
                 C 102 54, 102 46, 120 48
                 C 138 50, 138 60, 120 62
                 C 102 64, 102 56, 120 58
                 C 138 60, 138 70, 120 72
                 L 120 82" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Peso -->
        <polygon points="105,82 135,82 138,94 102,94" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
        <!-- Suelo -->
        <line x1="35" y1="132" x2="205" y2="132" stroke="#111" stroke-width="1.6"/>
        <text x="120" y="146" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5">suelo</text>
        <!-- Flecha altura H -->
        <line x1="150" y1="95" x2="150" y2="131" stroke="#111" stroke-width="1.1"/>
        <polygon points="147,100 150,94 153,100" fill="#111"/>
        <polygon points="147,126 150,132 153,126" fill="#111"/>
        <text x="159" y="117" font-style="italic">H</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el periodo de la función.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>El peso se suelta cuando su base se encuentra a una altura mínima de $1$ metro sobre el suelo, y alcanza una altura máxima de $1.8$ metros sobre el suelo. El gráfico de $H$ se muestra en la siguiente figura.</p>

    <div class="diagrama-centro">
      <svg id="svg-p8" width="420" height="175" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
        <!-- Eje t -->
        <line x1="40" y1="150" x2="395" y2="150" stroke="#111" stroke-width="1.2"/>
        <polyline points="389,146 395,150 389,154" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="403" y="154" font-style="italic">t</text>
        <!-- Eje H -->
        <line x1="50" y1="160" x2="50" y2="18" stroke="#111" stroke-width="1.2"/>
        <polyline points="46,24 50,18 54,24" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="50" y="12" text-anchor="middle" font-style="italic">H</text>
        <!-- Marcas eje H: 0.5 -> 120, 1 -> 90, 1.5 -> 60, 2 -> 30 -->
        <text x="42" y="164" text-anchor="end">0</text>
        <line x1="47" y1="120" x2="53" y2="120" stroke="#111" stroke-width="1"/>
        <text x="43" y="124" text-anchor="end">0.5</text>
        <line x1="47" y1="90" x2="53" y2="90" stroke="#111" stroke-width="1"/>
        <text x="43" y="94" text-anchor="end">1</text>
        <line x1="47" y1="60" x2="53" y2="60" stroke="#111" stroke-width="1"/>
        <text x="43" y="64" text-anchor="end">1.5</text>
        <line x1="47" y1="30" x2="53" y2="30" stroke="#111" stroke-width="1"/>
        <text x="43" y="34" text-anchor="end">2</text>
        <!-- Marca t = 10 -->
        <line x1="370" y1="147" x2="370" y2="153" stroke="#111" stroke-width="1"/>
        <text x="370" y="166" text-anchor="middle">10</text>
        <!-- Curva H(t) generada por script -->
        <path id="curva-p8" d="" fill="none" stroke="#111" stroke-width="1.4"/>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el valor de:
        <div class="subinciso">(i) $a$;</div>
        <div class="subinciso">(ii) $b$.</div>
      </div>
      <div class="inciso-puntaje">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el número de veces que el peso alcanza su altura máxima en los primeros cinco segundos de su movimiento.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Halle</strong> el primer instante en el que la base del peso alcanza una altura de $1.5$ metros.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Se programa una cámara para tomar una fotografía del peso en un instante elegido al azar durante los primeros cinco segundos de su movimiento.</p>

    <div class="inciso">
      <div class="inciso-texto">(e) <strong>Halle</strong> la probabilidad de que la altura de la base del peso sea mayor que $1.5$ metros en el instante en que se toma la fotografía.</div>
      <div class="inciso-puntaje">[4]</div>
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
