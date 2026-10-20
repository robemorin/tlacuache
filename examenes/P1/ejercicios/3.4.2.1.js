/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 7
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 3.4.2 (Problema del vecino más cercano)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Diagramas de Voronoi",
    seccion: "Problema del vecino más cercano",
    titulo: "Diagrama de Voronoi y nueva estación de guardas forestales",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Hay cuatro estaciones que utilizan los guardas forestales de un parque nacional.</p>
            <p>En el siguiente diagrama de Voronoi, las coordenadas de las estaciones son $A(6 , 2)$, $B(14 , 2)$, $C(18 , 6)$ y $D(10{,}8 ; 11{,}6)$, donde las distancias vienen dadas en kilómetros.</p>
            <p>Las líneas discontinuas representan los límites de las regiones que patrullan los guardas forestales de cada estación. Los límites coinciden en $P(10 , 6)$ y en $Q(13 , 7)$.</p>

            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 380 340" width="340" height="304" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Cuadrícula: x de 0 a 19 (cada 1 unidad = 15px, offset x=45), y de 0 a 17 (cada 1 unidad = 16px, y=0 en 300) -->
                    <!-- x: 45 + x*15. y: 300 - y*16 -->
                    <g stroke="#d5d5d5" stroke-width="0.7">
                        <!-- Verticales x=1..19 -->
                        <line x1="60" y1="28" x2="60" y2="300" /><line x1="75" y1="28" x2="75" y2="300" /><line x1="90" y1="28" x2="90" y2="300" /><line x1="105" y1="28" x2="105" y2="300" />
                        <line x1="120" y1="28" x2="120" y2="300" /><line x1="135" y1="28" x2="135" y2="300" /><line x1="150" y1="28" x2="150" y2="300" /><line x1="165" y1="28" x2="165" y2="300" />
                        <line x1="180" y1="28" x2="180" y2="300" /><line x1="195" y1="28" x2="195" y2="300" /><line x1="210" y1="28" x2="210" y2="300" /><line x1="225" y1="28" x2="225" y2="300" />
                        <line x1="240" y1="28" x2="240" y2="300" /><line x1="255" y1="28" x2="255" y2="300" /><line x1="270" y1="28" x2="270" y2="300" /><line x1="285" y1="28" x2="285" y2="300" />
                        <line x1="300" y1="28" x2="300" y2="300" /><line x1="315" y1="28" x2="315" y2="300" /><line x1="330" y1="28" x2="330" y2="300" />
                        <!-- Horizontales y=1..17 -->
                        <line x1="45" y1="284" x2="330" y2="284" /><line x1="45" y1="268" x2="330" y2="268" /><line x1="45" y1="252" x2="330" y2="252" /><line x1="45" y1="236" x2="330" y2="236" />
                        <line x1="45" y1="220" x2="330" y2="220" /><line x1="45" y1="204" x2="330" y2="204" /><line x1="45" y1="188" x2="330" y2="188" /><line x1="45" y1="172" x2="330" y2="172" />
                        <line x1="45" y1="156" x2="330" y2="156" /><line x1="45" y1="140" x2="330" y2="140" /><line x1="45" y1="124" x2="330" y2="124" /><line x1="45" y1="108" x2="330" y2="108" />
                        <line x1="45" y1="92" x2="330" y2="92" /><line x1="45" y1="76" x2="330" y2="76" /><line x1="45" y1="60" x2="330" y2="60" /><line x1="45" y1="44" x2="330" y2="44" /><line x1="45" y1="28" x2="330" y2="28" />
                    </g>
                    <!-- Ejes coordenados -->
                    <line x1="45" y1="300" x2="345" y2="300" stroke="#000" stroke-width="1.2" />
                    <polygon points="345,300 338,297 338,303" fill="#000" />
                    <text x="345" y="315" font-size="15" font-style="italic">$x$</text>

                    <line x1="45" y1="300" x2="45" y2="15" stroke="#000" stroke-width="1.2" />
                    <polygon points="45,15 42,22 48,22" fill="#000" />
                    <text x="40" y="10" font-size="15" font-style="italic">$y$</text>

                    <!-- Marcas eje X -->
                    <g font-size="12" text-anchor="middle" fill="#000">
                        <text x="40" y="314">0</text>
                        <text x="75" y="314">2</text><text x="105" y="314">4</text><text x="135" y="314">6</text><text x="165" y="314">8</text>
                        <text x="195" y="314">10</text><text x="225" y="314">12</text><text x="255" y="314">14</text><text x="285" y="314">16</text><text x="315" y="314">18</text>
                    </g>
                    <!-- Marcas eje Y -->
                    <g font-size="12" text-anchor="end" fill="#000">
                        <text x="40" y="272">2</text><text x="40" y="240">4</text><text x="40" y="208">6</text><text x="40" y="176">8</text>
                        <text x="40" y="144">10</text><text x="40" y="112">12</text><text x="40" y="80">14</text><text x="40" y="48">16</text>
                    </g>

                    <!-- Aristas del diagrama de Voronoi (discontinuas) -->
                    <!-- x = 10 de (10, 0) a (10, 6) -> (195, 300) a (195, 204) -->
                    <line x1="195" y1="300" x2="195" y2="204" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <!-- y = -0.5x + 11 de (0, 11) a (10, 6) -> (45, 124) a (195, 204) -->
                    <line x1="45" y1="124" x2="195" y2="204" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <!-- Mediatriz BD de P(10, 6) a Q(13, 7) -> (195, 204) a (240, 188) -->
                    <line x1="195" y1="204" x2="240" y2="188" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <!-- Mediatriz BC de Q(13, 7) hacia abajo a la derecha: y = -x + 20 -> a (19, 1) -> (330, 284) -->
                    <line x1="240" y1="188" x2="330" y2="284" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <!-- Mediatriz CD de Q(13, 7) hacia arriba a la derecha: y = 9/7(x-13) + 7 -> a (19, 14.7) -> (330, 64) -->
                    <line x1="240" y1="188" x2="330" y2="64" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />

                    <!-- Sitios y vértices -->
                    <!-- A(6, 2) -> (135, 268) -->
                    <circle cx="135" cy="268" r="2.5" fill="#000" /><text x="126" y="272" font-size="14">A</text>
                    <!-- B(14, 2) -> (255, 268) -->
                    <circle cx="255" cy="268" r="2.5" fill="#000" /><text x="258" y="272" font-size="14">B</text>
                    <!-- C(18, 6) -> (315, 204) -->
                    <circle cx="315" cy="204" r="2.5" fill="#000" /><text x="295" y="208" font-size="14">C</text>
                    <!-- D(10.8, 11.6) -> (207, 114.4) -->
                    <circle cx="207" cy="114.4" r="2.5" fill="#000" /><text x="193" y="116" font-size="14">D</text>

                    <!-- P(10, 6) -> (195, 204) -->
                    <circle cx="195" cy="204" r="2.5" fill="#000" /><text x="180" y="208" font-size="14">P</text>
                    <!-- Q(13, 7) -> (240, 188) -->
                    <circle cx="240" cy="188" r="2.5" fill="#000" /><text x="228" y="184" font-size="14">Q</text>
                </svg>
            </div>

            <p>Con el fin de reducir el área de las regiones que patrullan los guardas forestales, se va a construir una nueva estación dentro del cuadrilátero $ABCD$. La nueva estación se ubicará de tal manera que esté lo más lejos posible de la estación existente más próxima.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Muestre que la nueva estación se debería construir en $P$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <p>Se va a actualizar el diagrama de Voronoi para incluir la región que rodea a la nueva estación ubicada en $P$. Por ello, se han añadido al siguiente diagrama las aristas definidas por las mediatrices de $[AP]$ y de $[BP]$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Escriba la ecuación de la mediatriz de $[PC]$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">A partir de lo anterior, dibuje con precisión en el siguiente diagrama los límites que faltan de la región que rodea a $P$.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <div>Continua a la siguiente hoja...</div>
        </div>

        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>

            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 380 340" width="340" height="304" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Cuadrícula idéntica -->
                    <g stroke="#d5d5d5" stroke-width="0.7">
                        <line x1="60" y1="28" x2="60" y2="300" /><line x1="75" y1="28" x2="75" y2="300" /><line x1="90" y1="28" x2="90" y2="300" /><line x1="105" y1="28" x2="105" y2="300" />
                        <line x1="120" y1="28" x2="120" y2="300" /><line x1="135" y1="28" x2="135" y2="300" /><line x1="150" y1="28" x2="150" y2="300" /><line x1="165" y1="28" x2="165" y2="300" />
                        <line x1="180" y1="28" x2="180" y2="300" /><line x1="195" y1="28" x2="195" y2="300" /><line x1="210" y1="28" x2="210" y2="300" /><line x1="225" y1="28" x2="225" y2="300" />
                        <line x1="240" y1="28" x2="240" y2="300" /><line x1="255" y1="28" x2="255" y2="300" /><line x1="270" y1="28" x2="270" y2="300" /><line x1="285" y1="28" x2="285" y2="300" />
                        <line x1="300" y1="28" x2="300" y2="300" /><line x1="315" y1="28" x2="315" y2="300" /><line x1="330" y1="28" x2="330" y2="300" />
                        <line x1="45" y1="284" x2="330" y2="284" /><line x1="45" y1="268" x2="330" y2="268" /><line x1="45" y1="252" x2="330" y2="252" /><line x1="45" y1="236" x2="330" y2="236" />
                        <line x1="45" y1="220" x2="330" y2="220" /><line x1="45" y1="204" x2="330" y2="204" /><line x1="45" y1="188" x2="330" y2="188" /><line x1="45" y1="172" x2="330" y2="172" />
                        <line x1="45" y1="156" x2="330" y2="156" /><line x1="45" y1="140" x2="330" y2="140" /><line x1="45" y1="124" x2="330" y2="124" /><line x1="45" y1="108" x2="330" y2="108" />
                        <line x1="45" y1="92" x2="330" y2="92" /><line x1="45" y1="76" x2="330" y2="76" /><line x1="45" y1="60" x2="330" y2="60" /><line x1="45" y1="44" x2="330" y2="44" /><line x1="45" y1="28" x2="330" y2="28" />
                    </g>
                    <!-- Ejes -->
                    <line x1="45" y1="300" x2="345" y2="300" stroke="#000" stroke-width="1.2" />
                    <polygon points="345,300 338,297 338,303" fill="#000" />
                    <text x="345" y="315" font-size="15" font-style="italic">$x$</text>

                    <line x1="45" y1="300" x2="45" y2="15" stroke="#000" stroke-width="1.2" />
                    <polygon points="45,15 42,22 48,22" fill="#000" />
                    <text x="40" y="10" font-size="15" font-style="italic">$y$</text>

                    <!-- Números -->
                    <g font-size="12" text-anchor="middle" fill="#000">
                        <text x="40" y="314">0</text>
                        <text x="75" y="314">2</text><text x="105" y="314">4</text><text x="135" y="314">6</text><text x="165" y="314">8</text>
                        <text x="195" y="314">10</text><text x="225" y="314">12</text><text x="255" y="314">14</text><text x="285" y="314">16</text><text x="315" y="314">18</text>
                    </g>
                    <g font-size="12" text-anchor="end" fill="#000">
                        <text x="40" y="272">2</text><text x="40" y="240">4</text><text x="40" y="208">6</text><text x="40" y="176">8</text>
                        <text x="40" y="144">10</text><text x="40" y="112">12</text><text x="40" y="80">14</text><text x="40" y="48">16</text>
                    </g>

                    <!-- Aristas anteriores en discontinuo -->
                    <line x1="45" y1="124" x2="195" y2="204" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <line x1="195" y1="204" x2="240" y2="188" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <line x1="240" y1="188" x2="330" y2="284" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />
                    <line x1="240" y1="188" x2="330" y2="64" stroke="#000" stroke-width="1.3" stroke-dasharray="4,4" />

                    <!-- Nuevas aristas continuas gruesas añadidas (mediatrices AP y BP) -->
                    <!-- De (2, 10) a (10, 2) -> (75, 140) a (195, 268) -->
                    <line x1="75" y1="140" x2="195" y2="268" stroke="#000" stroke-width="2.2" />
                    <!-- De (10, 2) a (14, 6) -> (195, 268) a (255, 204) -->
                    <line x1="195" y1="268" x2="255" y2="204" stroke="#000" stroke-width="2.2" />

                    <!-- Sitios y vértices -->
                    <circle cx="135" cy="268" r="2.5" fill="#000" /><text x="126" y="272" font-size="14">A</text>
                    <circle cx="255" cy="268" r="2.5" fill="#000" /><text x="258" y="272" font-size="14">B</text>
                    <circle cx="315" cy="204" r="2.5" fill="#000" /><text x="295" y="208" font-size="14">C</text>
                    <circle cx="207" cy="114.4" r="2.5" fill="#000" /><text x="193" y="116" font-size="14">D</text>
                    <circle cx="195" cy="204" r="2.5" fill="#000" /><text x="180" y="208" font-size="14">P</text>
                </svg>
            </div>

            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Los posibles puntos que maximizan la distancia a las estaciones más cercanas son los vértices de Voronoi P y Q dentro de la región. Distancia desde P a A, B o D: d = sqrt((10-6)^2 + (6-2)^2) = sqrt(32) ≈ 5.66 km. Distancia desde Q a B, C o D: d = sqrt((13-14)^2 + (7-2)^2) = sqrt(26) ≈ 5.10 km. Como 5.66 km > 5.10 km, P está a mayor distancia de la estación más cercana que Q, por lo que la estación debe construirse en P.  (b)(i) P(10, 6) y C(18, 6) tienen la misma coordenada y. El punto medio es ((10+18)/2, 6) = (14, 6). La recta mediatriz es perpendicular al segmento horizontal, por tanto es la recta vertical x = 14.  (ii) La región de P se completa dibujando el segmento vertical desde (14, 6) hasta Q(13, 7) o hasta la arista superior con D (segmento x = 14 desde y = 6 hasta y = 7, y el segmento que une con la arista superior)."
    };
}
