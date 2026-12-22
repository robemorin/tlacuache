import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Función coseno: amplitud, periodo y evaluación",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Considere la función $f(x) = a\\cos(bx)$ con $a, b \\in \\mathbb{Z}^+$. La siguiente figura muestra parte del gráfico de $f$.</p>

    <div class="diagrama-centro">
      <svg id="svg-p1" width="470" height="235" viewBox="0 0 470 235" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 10.5px;">
        <g id="grid-p1" stroke="#cbd5e1" stroke-width="0.8"></g>
        <!-- Eje x (y=115) -->
        <line x1="14" y1="115" x2="452" y2="115" stroke="#111" stroke-width="1.2"/>
        <polyline points="446,111 452,115 446,119" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="458" y="119" font-style="italic" font-size="12">x</text>
        <!-- Eje y (x=136) -->
        <line x1="136" y1="222" x2="136" y2="14" stroke="#111" stroke-width="1.2"/>
        <polyline points="132,20 136,14 140,20" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="136" y="10" text-anchor="middle" font-style="italic" font-size="12">y</text>
        <g id="labels-p1" fill="#111"></g>
        <path id="curva-p1" d="" fill="none" stroke="#111" stroke-width="1.6"/>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de $a$.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)
        <div class="subinciso">(i) <strong>Escriba</strong> el periodo de $f$.</div>
        <div class="subinciso">(ii) A partir de lo anterior, <strong>halle</strong> el valor de $b$.</div>
      </div>
      <div class="inciso-puntaje">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $f\\left(\\dfrac{\\pi}{6}\\right)$.</div>
      <div class="inciso-puntaje">[3]</div>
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
