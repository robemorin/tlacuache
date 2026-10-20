/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 13
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 5.4.3 (Área bajo la curva)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Cálculo integral",
    seccion: "Área bajo la curva",
    titulo: "Diseño de una ventana: modelo cuadrático e integración del área",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Irina utiliza unos ejes de coordenadas para dibujar el diseño de una ventana. La base de la ventana está en el eje $x$, la parte superior de la ventana tiene forma de curva cuadrática y los lados son líneas verticales, tal y como se muestra en la figura. Los extremos de la curva son los puntos $(0 , 10)$ y $(8 , 10)$, y el vértice de la curva está en $(4 , 12)$. Las distancias vienen dadas en centímetros.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <svg viewBox="0 0 280 230" width="240" height="197" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Ejes de coordenadas -->
                    <path d="M 80,190 L 80,70 Q 136,22 192,70 L 192,190 Z" fill="#cfcfcf" stroke="#000" stroke-width="1.3" />

                    <!-- Eje X -->
                    <line x1="60" y1="190" x2="230" y2="190" stroke="#000" stroke-width="1.2" />
                    <polygon points="230,190 223,187 223,193" fill="#000" />
                    <text x="232" y="195" font-size="15" font-style="italic">$x$</text>

                    <!-- Eje Y -->
                    <line x1="80" y1="205" x2="80" y2="20" stroke="#000" stroke-width="1.2" />
                    <polygon points="80,20 77,27 83,27" fill="#000" />
                    <text x="70" y="18" font-size="15" font-style="italic">$y$</text>
                </svg>
            </div>

            <p>La curva cuadrática se puede expresar en la forma $y = ax^2 + bx + c$, para $0 \leq x \leq 8$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Escriba el valor de $c$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">A partir de lo anterior, plantee dos ecuaciones donde las incógnitas sean $a$ y $b$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">A partir de lo anterior, halle la ecuación de la curva cuadrática.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[5]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el área de la región que está sombreada en el diseño de Irina.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <div>Continua a la siguiente hoja...</div>
        </div>

        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <tlacuache-renglon n="28" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) En (0, 10): c = 10  (ii) En el vértice (4, 12): 16a + 4b + 10 = 12 → 16a + 4b = 2 (o 4a + b = 0.5 o -b/(2a) = 4). En (8, 10): 64a + 8b + 10 = 10 → 64a + 8b = 0 (o 8a + b = 0)  (iii) Resolviendo el sistema: 8a + b = 0 → b = -8a. Sustituyendo: 16a + 4(-8a) = 2 → -16a = 2 → a = -0.125 (-1/8), b = 1. La ecuación es y = -0.125x^2 + x + 10 (o y = -1/8 x^2 + x + 10)  (b) Área = \\int_0^8 (-0.125x^2 + x + 10) dx = [-0.125/3 x^3 + 0.5x^2 + 10x]_0^8 = -64/3 + 32 + 80 = 272/3 ≈ 90.7 cm^2 (90.666... cm^2)"
    };
}
