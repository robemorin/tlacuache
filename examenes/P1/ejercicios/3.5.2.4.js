/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 8
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 3.5.2 (Área de sectores circulares)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Geometría del círculo",
    seccion: "Área de sectores circulares",
    titulo: "Gorro de fiesta cónico a partir de un sector circular",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Joey está fabricando un gorro de fiesta con forma de cono. El gorro está hecho a partir de un sector circular ($AOB$) que procede de un trozo de papel circular de $18\\text{ cm}$ de radio. Además, $\\text{A}\\hat{\\text{O}}\\text{B} = \\theta$, tal y como se muestra en la figura.</p>

            <p style="text-align: right; font-size: 0.85em; margin: 0 10% 4px 0;"><em>la figura no está dibujada a escala</em></p>
            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 320 180" width="280" height="158" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Sector circular: centro O en (160, 30), radio R = 130 -->
                    <!-- B a 0 grados (derecha): (290, 30). O(160, 30). A a ángulo 130 grados (hacia abajo a la izquierda): 
                         cos(130°) = -0.6428, sin(130°) = 0.7660 -> x = 160 - 83.56 = 76.4, y = 30 + 99.58 = 129.6 -->
                    <path d="M 160,30 L 290,30 A 130 130 0 0 1 76.4,129.6 Z" fill="none" stroke="#000" stroke-width="1.3" />
                    <!-- Arco del ángulo theta -->
                    <path d="M 190,30 A 30 30 0 0 1 140.7,53" fill="none" stroke="#000" stroke-width="1" />
                    <text x="168" y="52" font-size="14">$\\theta$</text>

                    <!-- Puntos -->
                    <circle cx="160" cy="30" r="2.5" fill="#000" />
                    <circle cx="290" cy="30" r="2.5" fill="#000" />
                    <circle cx="76.4" cy="129.6" r="2.5" fill="#000" />

                    <!-- Etiquetas -->
                    <text x="156" y="20" font-size="15">O</text>
                    <text x="290" y="22" font-size="15">B</text>
                    <text x="60" y="134" font-size="15">A</text>
                    <text x="210" y="22" font-size="14">$18\\text{ cm}$</text>
                </svg>
            </div>

            <p>Para fabricar el gorro, se unen los lados $[OA]$ y $[OB]$. La base del gorro tiene $6{,}5\\text{ cm}$ de radio.</p>

            <p style="text-align: right; font-size: 0.85em; margin: 0 10% 4px 0;"><em>la figura no está dibujada a escala</em></p>
            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 260 200" width="230" height="177" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Cono: vértice O en (130, 25), base centrada en (130, 160) con rx=65, ry=18 -->
                    <ellipse cx="130" cy="160" rx="65" ry="18" fill="none" stroke="#000" stroke-width="1.3" />
                    <!-- Lados del cono -->
                    <line x1="130" y1="25" x2="65" y2="160" stroke="#000" stroke-width="1.3" />
                    <line x1="130" y1="25" x2="195" y2="160" stroke="#000" stroke-width="1.3" />
                    <!-- Generatriz de unión OA / OB discontinua -->
                    <line x1="130" y1="25" x2="90" y2="173" stroke="#000" stroke-width="1.2" stroke-dasharray="3,3" />

                    <!-- Flecha doble para radio de base -->
                    <line x1="130" y1="160" x2="195" y2="160" stroke="#000" stroke-width="1.2" />
                    <polygon points="130,160 137,157 137,163" fill="#000" />
                    <polygon points="195,160 188,157 188,163" fill="#000" />
                    <text x="145" y="152" font-size="13">$6{,}5\\text{ cm}$</text>

                    <!-- Puntos -->
                    <circle cx="130" cy="25" r="2.5" fill="#000" />
                    <circle cx="90" cy="173" r="2.5" fill="#000" />

                    <!-- Etiquetas -->
                    <text x="126" y="16" font-size="15">O</text>
                    <text x="75" y="190" font-size="14">A / B</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Escriba, en función de $\\pi$, el perímetro de la base del gorro.</span>
                        </li>
                        <li>
                            <span class="ib-texto">Halle el valor de $\\theta$.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el área de la superficie externa del gorro.</span>
                    <span class="ib-mark">[2]</span>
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
        respuesta: "(a)(i) Perímetro = 2 · \\pi · r = 2 · \\pi · 6.5 = 13\\pi cm  (ii) La longitud del arco del sector es igual al perímetro de la base: s = R · \\theta = 18\\theta = 13\\pi → \\theta = 13\\pi / 18 rad ≈ 2.27 rad (o en grados: 130°)  (b) Área lateral = \\pi · r · l = \\pi · 6.5 · 18 = 117\\pi ≈ 368 cm^2 (367.566... cm^2)"
    };
}
