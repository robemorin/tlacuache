// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 11
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 1.2.2 (Sucesiones geométricas y sumas parciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica alternante en entrenamiento de carrera",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>La casa de Kristi está situada en una carretera recta y larga que tiene dirección este-oeste. La carretera se puede modelizar mediante la ecuación $y = 0$; la casa se encuentra en el origen $(0, 0)$.</p>
            <p>Kristi está entrenando para un maratón; para ello, corre desde su casa hasta un punto de la carretera y luego vuelve a casa en autobús.</p>
            <ul style="list-style-type: disc; margin-left: 25px; margin-bottom: 10px;">
                <li>El primer día, Kristi corre $2\\text{ kilómetros}$ hacia el este, hasta el punto $A(2, 0)$.</li>
                <li>El segundo día, Kristi corre hacia el oeste, hasta el punto $B$.</li>
                <li>El tercer día, Kristi corre $4{,}5\\text{ kilómetros}$ hacia el este, hasta el punto $C(4{,}5 ; 0)$.</li>
            </ul>
            <p>Toda esta información aparece representada en la siguiente figura.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="460" height="150" viewBox="0 0 460 150" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Eje Y (norte) -->
                    <line x1="190" y1="20" x2="190" y2="120" stroke="#000" stroke-width="1.5"/>
                    <polygon points="190,15 186,23 194,23" fill="#000"/>
                    <text x="195" y="25" font-size="15" font-style="italic">y</text>
                    <text x="175" y="15" font-size="12">norte</text>

                    <!-- Eje X (carretera este-oeste) -->
                    <line x1="30" y1="80" x2="430" y2="80" stroke="#000" stroke-width="1.8"/>
                    <polygon points="435,80 427,76 427,84" fill="#000"/>
                    <text x="435" y="95" font-size="15" font-style="italic">x</text>

                    <!-- Casa en el origen (190, 80) -->
                    <circle cx="190" cy="80" r="3.5" fill="#000"/>
                    <text x="175" y="98" font-size="13">casa</text>

                    <!-- Punto B al oeste (izq de casa) -->
                    <circle cx="110" cy="80" r="3.5" fill="#000"/>
                    <text x="105" y="98" font-size="15" font-style="italic">B</text>

                    <!-- Punto A al este (2, 0) -->
                    <circle cx="250" cy="80" r="3.5" fill="#000"/>
                    <text x="235" y="98" font-size="13">$A(2, 0)$</text>

                    <!-- Punto C al este (4.5, 0) -->
                    <circle cx="350" cy="80" r="3.5" fill="#000"/>
                    <text x="330" y="98" font-size="13">$C(4{,}5 ; 0)$</text>
                </svg>
            </div>

            <p>Kristi va aumentando cada día la distancia que corre. El punto al que llega cada día se puede representar mediante una coordenada $x$. Estas coordenadas $x$ forman una progresión geométrica.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Muestre que la razón común ($r$) es igual a $-1{,}5$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>El $6.^{\\circ}$ día, Kristi corre hasta el punto $F$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle la ubicación del punto $F$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la distancia total que ha corrido Kristi durante los $7$ primeros días de entrenamiento.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <div style="text-align: right; font-size: 0.85em; font-style: italic; color: #555; margin-top: 5px;">(Esta pregunta continúa en la página siguiente)</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <tlacuache-renglon n="24" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$u_1 = 2$, $u_3 = 4{,}5$. Como $u_3 = u_1 r^2 \\implies 4{,}5 = 2 r^2 \\implies r^2 = 2{,}25 \\implies r = \\pm 1{,}5$.
            <br>Dado que el segundo día corre hacia el oeste (sentido opuesto, coordenadas alternantes), $r = -1{,}5$.</li>
            <li>$u_6 = u_1 r^5 = 2(-1{,}5)^5 = 2(-7{,}59375) = -15{,}1875$.
            <br>Ubicación de $F$: $(-15{,}2 ; 0)$ (o $x = -15{,}2\\text{ km}$, o $15{,}2\\text{ km}$ al oeste del origen).</li>
            <li>Para la distancia total corrida, se suman las distancias absolutas diarias ($d_1 = 2, r = +1{,}5, n = 7$):
            <br>$S_7 = \\dfrac{2(1{,}5^7 - 1)}{1{,}5 - 1} = \\dfrac{2(17{,}0859375 - 1)}{0{,}5} = 4(16{,}0859375) = 64{,}34375 \\approx 64{,}3\\text{ km}$.</li>
        </ol>
    `;

    return { html, respuesta };
}
