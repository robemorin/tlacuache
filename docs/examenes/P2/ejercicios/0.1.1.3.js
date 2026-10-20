/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 3
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 2.5.2 (Amplitud y periodo de modelos sinusoidales)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen en curso",
    seccion: "Revisión",
    titulo: "Modelización del movimiento circular de una pala eólica mediante funciones cosenoidales",
    tipo: 2,
    puntos: 20
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 20]</p>
            <p>Una turbina eólica se ha diseñado de modo que genere energía eléctrica con la rotación de las palas. La turbina está instalada en un terreno horizontal y está compuesta por una torre vertical y tres palas.</p>
            <p>El punto $A$ se encuentra en la base de la torre y justo debajo del punto $B$, que está en la parte superior de la torre. La altura de la torre ($AB$) es igual a $90\\text{ m}$. Las palas de la turbina coinciden en $B$ y cada una de ellas tiene una longitud de $40\\text{ m}$. Toda esta información se representa en la siguiente figura.</p>
            
            <div style="text-align: center; margin: 20px 0;">
                <svg width="340" height="300" viewBox="0 0 340 300" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Suelo horizontal -->
                    <line x1="40" y1="260" x2="300" y2="260" stroke="#000" stroke-width="2"/>
                    <text x="50" y="280" font-size="14" font-style="italic">suelo</text>

                    <!-- Torre vertical AB -->
                    <line x1="160" y1="260" x2="160" y2="120" stroke="#000" stroke-width="2"/>
                    <circle cx="160" cy="260" r="3" fill="#000"/>
                    <circle cx="160" cy="120" r="4" fill="#000"/>
                    <text x="145" y="260" font-size="15" font-weight="bold">A</text>
                    <text x="145" y="115" font-size="15" font-weight="bold">B</text>

                    <!-- Cota altura torre 90 -->
                    <line x1="125" y1="260" x2="125" y2="120" stroke="#555" stroke-dasharray="3,3" stroke-width="1"/>
                    <line x1="120" y1="260" x2="130" y2="260" stroke="#555" stroke-width="1"/>
                    <line x1="120" y1="120" x2="130" y2="120" stroke="#555" stroke-width="1"/>
                    <text x="100" y="195" font-size="14">90</text>

                    <!-- Pala BC y otras dos palas -->
                    <!-- Círculo de rotación punteado -->
                    <circle cx="160" cy="120" r="70" stroke="#bbb" stroke-dasharray="4,4" fill="none"/>

                    <!-- Pala 1 (hacia arriba a la derecha, C) -->
                    <!-- angulo aprox 50 deg desde horizontal o 140 -->
                    <line x1="160" y1="120" x2="210" y2="70" stroke="#000" stroke-width="2.5"/>
                    <circle cx="210" cy="70" r="3.5" fill="#000"/>
                    <text x="218" y="68" font-size="15" font-weight="bold">C</text>
                    <text x="195" y="110" font-size="13">40</text>
                    <text x="220" y="100" font-size="13" font-style="italic">pala</text>

                    <!-- Otras 2 palas para completar la turbina -->
                    <line x1="160" y1="120" x2="110" y2="170" stroke="#888" stroke-width="2"/>
                    <line x1="160" y1="120" x2="160" y2="190" stroke="#888" stroke-width="2"/>

                    <!-- Cota h para C -->
                    <line x1="260" y1="260" x2="260" y2="70" stroke="#555" stroke-dasharray="3,3" stroke-width="1"/>
                    <line x1="255" y1="260" x2="265" y2="260" stroke="#555" stroke-width="1"/>
                    <line x1="255" y1="70" x2="265" y2="70" stroke="#555" stroke-width="1"/>
                    <line x1="210" y1="70" x2="260" y2="70" stroke="#aaa" stroke-dasharray="2,2"/>
                    <text x="270" y="170" font-size="15" font-style="italic">h</text>

                    <text x="170" y="25" font-size="12" fill="#555" font-style="italic" text-anchor="middle">la figura no está dibujada a escala</text>
                </svg>
            </div>

            <p>El extremo de una de las palas de la turbina se representa mediante el punto $C$ en la figura.<br>
            Sea $h$ la altura (medida en metros) de $C$ con respecto al suelo, donde $h$ varía a medida que la pala va rotando.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">El valor máximo de $h$</span></li>
                        <li><span class="ib-texto">El valor mínimo de $h$ <span class="ib-puntos">[2]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>En condiciones normales, las palas de la turbina realizan $12$ rotaciones completas por minuto, moviéndose a velocidad constante.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Halle el tiempo (en segundos) que tarda la pala $[BC]$ en realizar una rotación completa en estas condiciones.</span></li>
                        <li><span class="ib-texto">Calcule el ángulo (en grados) que rota la pala $[BC]$ en un segundo. <span class="ib-puntos">[3]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>La altura ($h$) del punto $C$ se puede modelizar mediante la siguiente función. El tiempo $t$ (dado en segundos) se mide desde el instante en el que la pala $[BC]$ pasa por primera vez por $[AB]$.</p>
            $$h(t) = 90 - 40\\cos(72t^\\circ), \\quad t \\ge 0.$$

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Escriba la amplitud de la función.</span></li>
                        <li><span class="ib-texto">Halle el período de la función. <span class="ib-puntos">[2]</span></span></li>
                    </ol>
                </li>
                <li><span class="ib-texto">Dibuje aproximadamente la función $h(t)$ para $0 \\le t \\le 5$, rotulando claramente las coordenadas de los máximos y de los mínimos. <span class="ib-puntos">[3]</span></span></li>
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Halle la altura de $C$ con respecto al suelo cuando $t = 2$.</span></li>
                        <li><span class="ib-texto">Halle el tiempo (en segundos) que pasa el punto $C$ a una altura de más de $100\\text{ m}$ en cada rotación completa. <span class="ib-puntos">[5]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>Cuando mira por su ventana, Tim tiene una visión parcial de la turbina eólica giratoria. La posición de la ventana es tal que Tim no puede ver ninguna zona de la turbina eólica que esté a más de $100\\text{ m}$ del suelo.</p>

            <ol class="ib-lista" type="a" start="6">
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">En un instante cualquiera, halle la probabilidad de que el punto $C$ sea visible desde la ventana de Tim.</span></li>
                        <li><span class="ib-texto">La velocidad del viento aumenta. Las palas rotan al doble de velocidad, pero siguen yendo a un ritmo constante. En un instante cualquiera, halle la probabilidad de que Tim pueda ver el punto $C$ desde su ventana. Justifique su respuesta. <span class="ib-puntos">[5]</span></span></li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    const respuesta = `
        <div class="respuesta-ib">
            <p><strong>Respuesta de la Pregunta ${i}</strong></p>
            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$h_{\\max} = 90 + 40 = 130\\text{ m}$</li>
                        <li>$h_{\\min} = 90 - 40 = 50\\text{ m}$</li>
                    </ol>
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$\\text{Período} = \\dfrac{60}{12} = 5\\text{ segundos}$</li>
                        <li>$\\text{Velocidad angular} = \\dfrac{360^\\circ}{5\\text{ s}} = 72^\\circ/\\text{s}$</li>
                    </ol>
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$\\text{Amplitud} = 40$</li>
                        <li>$\\text{Período} = \\dfrac{360^\\circ}{72^\\circ} = 5\\text{ segundos}$</li>
                    </ol>
                </li>
                <li>
                    Bosquejo de la función en $[0, 5]$:<br>
                    - Mínimos locales: $(0, 50)$ y $(5, 50)$<br>
                    - Máximo local: $(2{,}5, 130)$<br>
                    - Eje central horizontal: $h = 90$
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$h(2) = 90 - 40\\cos(144^\\circ) \\approx 122\\text{ m}$ ($122{,}36...\\text{ m}$)</li>
                        <li>
                            Resolvemos $h(t) > 100$ en $[0, 5]$:<br>
                            $90 - 40\\cos(72t^\\circ) = 100 \\implies \\cos(72t^\\circ) = -0{,}25$<br>
                            $72t^\\circ \\approx 104{,}478^\\circ \\implies t_1 \\approx 1{,}451\\text{ s}$<br>
                            $72t^\\circ \\approx 255{,}522^\\circ \\implies t_2 \\approx 3{,}549\\text{ s}$<br>
                            Tiempo por encima de $100\\text{ m} = t_2 - t_1 = 3{,}549 - 1{,}451 \\approx 2{,}10\\text{ segundos}$ ($2{,}098\\text{ s}$).
                        </li>
                    </ol>
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            Tim ve el punto $C$ cuando $h \\le 100\\text{ m}$.<br>
                            Tiempo visible por ciclo $= 5 - 2{,}0978 = 2{,}9022\\text{ segundos}$.<br>
                            $$\\mathrm{P}(C \\text{ es visible}) = \\dfrac{2{,}9022}{5} \\approx 0{,}580 \\quad (58{,}0\\,\\%)$$
                        </li>
                        <li>
                            La probabilidad **no cambia**, sigue siendo $\\approx 0{,}580$.<br>
                            *Justificación:* Al duplicarse la velocidad angular, tanto el período total como el tiempo que pasa en cada sector de la circunferencia se reducen a la mitad (se dividen por 2 en la misma proporción), por lo que la proporción geométrica / de tiempo ocupada por el arco visible respecto al ciclo completo permanece exactamente constante.
                        </li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    return { html, respuesta };
}
