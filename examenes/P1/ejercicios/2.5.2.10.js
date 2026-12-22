import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Función seno: amplitud, periodo y evaluación",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Considere la función $f(x) = a\\sin(bx)$ con $a, b \\in \\mathbb{Z}^+$. La siguiente figura muestra parte del gráfico de $f$.</p>

    <div class="diagrama-centro">
      <svg id="svg-p1" width="460" height="245" viewBox="0 0 460 245" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 11px;">
        <!-- Cuadrícula generada por script -->
        <g id="grid-p1" stroke="#cbd5e1" stroke-width="0.8"></g>
        <!-- Eje x (y=120) -->
        <line x1="20" y1="120" x2="442" y2="120" stroke="#111" stroke-width="1.2"/>
        <polyline points="436,116 442,120 436,124" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="448" y="124" font-style="italic" font-size="12">x</text>
        <!-- Eje y (x=104) -->
        <line x1="104" y1="232" x2="104" y2="14" stroke="#111" stroke-width="1.2"/>
        <polyline points="100,20 104,14 108,20" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="104" y="10" text-anchor="middle" font-style="italic" font-size="12">y</text>
        <!-- Etiquetas ejes generadas por script -->
        <g id="labels-p1" fill="#111"></g>
        <!-- Curva f(x) = 7 sin(2x) -->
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
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $f\\left(\\dfrac{\\pi}{12}\\right)$.</div>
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
