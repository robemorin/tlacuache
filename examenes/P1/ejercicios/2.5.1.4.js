// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 12
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 2.5.1 (Funciones seno y coseno) y 2.5.2 (Amplitud y periodo)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Movimiento circular y modelo sinusoidal de rueda giratoria",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Un gato corre por dentro de una rueda circular, haciendo que la rueda gire a velocidad constante en sentido contrario a las agujas del reloj. La altura ($h\\text{ cm}$) a la que se encuentra un punto fijo ($P$) de la rueda se puede modelizar mediante la ecuación $h(t) = a\\operatorname{sen}(bt) + c$, donde $t$ es el tiempo en segundos y $a, b, c \\in \\mathbb{R}^+$.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="240" height="200" viewBox="0 0 240 200" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Rueda exterior e interior -->
                    <circle cx="120" cy="100" r="75" fill="none" stroke="#000" stroke-width="2.5"/>
                    <circle cx="120" cy="100" r="68" fill="none" stroke="#555" stroke-width="1.2"/>
                    
                    <!-- Centro -->
                    <circle cx="120" cy="100" r="2.5" fill="#000"/>
                    
                    <!-- Punto P en el lado derecho (a la altura del centro h=78) -->
                    <circle cx="195" cy="100" r="4.5" fill="#000"/>
                    <text x="205" y="105" font-size="16" font-weight="bold" font-style="italic">P</text>

                    <!-- Flecha indicando rotación en sentido antihorario -->
                    <!-- Arco en la parte superior -->
                    <path d="M 120 18 A 82 82 0 0 0 50 55" fill="none" stroke="#000" stroke-width="1.8"/>
                    <polygon points="46,62 55,54 48,50" fill="#000"/>

                    <!-- Suelo de apoyo tenue -->
                    <line x1="30" y1="185" x2="210" y2="185" stroke="#333" stroke-width="1.5"/>
                    <!-- Soporte base -->
                    <line x1="120" y1="175" x2="120" y2="185" stroke="#333" stroke-width="2"/>
                    <line x1="100" y1="185" x2="140" y2="185" stroke="#333" stroke-width="3"/>
                </svg>
            </div>

            <p>En el instante $t = 0$, el punto $P$ se encuentra a una altura de $78\\text{ cm}$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el valor de $c$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>En el instante $t = 4$, el punto $P$ alcanza por primera vez su altura máxima, igual a $143\\text{ cm}$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el valor de:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">$a$</span></li>
                        <li><span class="ib-texto">$b$</span></li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la altura mínima del punto $P$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>Un rato después, el gato ya está cansado, con lo que el punto $P$ gira a una nueva velocidad constante y tarda el doble en dar una vuelta completa.</p>

            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto">Escriba el nuevo valor de $b$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            
        </div>
        <div class="newpage"></div>
        <tlacuache-renglon n="20" color="gray" alto="28"/>
    `;

    const respuesta = `
        <ol type="a">
            <li>$h(0) = a\\operatorname{sen}(0) + c = 78 \\implies c = 78$.</li>
            <li>
                <ol type="i">
                    <li>La amplitud es $a = \\text{altura máxima} - c = 143 - 78 = 65$.</li>
                    <li>Como alcanza el máximo en un cuarto de periodo ($t = 4$), el periodo completo es $T = 4 \\times 4 = 16\\text{ s}$.
                    <br>$b = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{16} = \\dfrac{\\pi}{8} \\approx 0{,}393$ (o en grados: $\\dfrac{360^\\circ}{16} = 22{,}5^\\circ$).</li>
                </ol>
            </li>
            <li>$\\text{Altura mínima} = c - a = 78 - 65 = 13\\text{ cm}$.</li>
            <li>Al tardar el doble en dar una vuelta ($T_{\\text{nuevo}} = 32\\text{ s}$), el nuevo valor es $b = \\dfrac{\\pi}{16} \\approx 0{,}196$ (o $11{,}25^\\circ$).</li>
        </ol>
    `;

    return { html, respuesta };
}
