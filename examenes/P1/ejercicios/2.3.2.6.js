// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 3
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 2.3.2 (Eje de simetría y vértice) y 2.3.3 (Intersecciones y raíces)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Trayectoria cuadrática de una jabalina",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>DeVaughn lanza la jabalina en una competición escolar de atletismo.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="420" height="180" viewBox="0 0 420 180" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Suelo horizontal -->
                    <line x1="40" y1="150" x2="380" y2="150" stroke="#000" stroke-width="1.8"/>
                    
                    <!-- Silueta estilizada de lanzador en x=70 -->
                    <!-- Cabeza y cuerpo -->
                    <circle cx="70" cy="110" r="6" fill="none" stroke="#444" stroke-width="1.5"/>
                    <line x1="70" y1="116" x2="70" y2="136" stroke="#444" stroke-width="1.5"/>
                    <!-- Piernas -->
                    <line x1="70" y1="136" x2="60" y2="150" stroke="#444" stroke-width="1.5"/>
                    <line x1="70" y1="136" x2="80" y2="150" stroke="#444" stroke-width="1.5"/>
                    <!-- Brazos sosteniendo jabalina -->
                    <line x1="70" y1="122" x2="82" y2="114" stroke="#444" stroke-width="1.5"/>

                    <!-- Trayectoria parabólica de la punta de la jabalina -->
                    <!-- Comienza en (82, 114), sube hasta vértice (~210, 40), cae al suelo (~340, 150) -->
                    <path d="M 82 114 Q 210 20 340 150" fill="none" stroke="#000" stroke-width="1.8" stroke-dasharray="5,4"/>

                    <!-- Jabalina en vuelo en un punto intermedio -->
                    <line x1="180" y1="72" x2="230" y2="48" stroke="#000" stroke-width="2.5"/>
                    <!-- Flecha indicando altura h -->
                    <line x1="260" y1="52" x2="260" y2="150" stroke="#666" stroke-width="1.2" stroke-dasharray="3,3"/>
                    <text x="265" y="105" font-size="16" font-style="italic">h</text>
                    <polyline points="257,58 260,52 263,58" fill="none" stroke="#666" stroke-width="1.2"/>
                    <polyline points="257,144 260,150 263,144" fill="none" stroke="#666" stroke-width="1.2"/>
                </svg>
            </div>

            <p>La altura sobre el nivel del suelo ($h$ metros) a la que está la punta delantera de la jabalina se puede modelizar mediante la siguiente función cuadrática:</p>
            <p style="text-align: center;">$$h(t) = -3{,}6t^2 + 10{,}8t + 1{,}8 , \\quad t \\ge 0$$</p>
            <p>donde $t$ es el tiempo (en segundos) que ha trascurrido desde que se lanzó la jabalina.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la altura a la que está la punta delantera de la jabalina en el instante en el que se lanza la jabalina.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle cuál es el valor de $t$ cuando la punta delantera de la jabalina alcanza la altura máxima.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle cuál es el valor de $t$ cuando la punta delantera de la jabalina toca el suelo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$h(0) = 1{,}8\\text{ m}$.</li>
            <li>$t = -\\dfrac{b}{2a} = -\\dfrac{10{,}8}{2(-3{,}6)} = 1{,}5\\text{ segundos}$ (o resolviendo $h'(t) = -7{,}2t + 10{,}8 = 0$).</li>
            <li>Resolviendo $-3{,}6t^2 + 10{,}8t + 1{,}8 = 0$ con $t > 0$: $t = \\dfrac{-10{,}8 - \\sqrt{10{,}8^2 - 4(-3{,}6)(1{,}8)}}{-7{,}2} \\approx 3{,}16\\text{ segundos}$ ($3{,}15831\\dots$).</li>
        </ol>
    `;

    return { html, respuesta };
}
