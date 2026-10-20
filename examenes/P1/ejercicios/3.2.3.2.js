/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 2
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 3.2.3 (Regla del coseno)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Trigonometría",
    seccion: "Regla del coseno",
    titulo: "Triángulo de las Bermudas: regla del coseno y área",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>El Triángulo de las Bermudas es una región del océano Atlántico que tiene por vértices a Miami (M), las Bermudas (B) y San Juan (S), tal y como se muestra en la figura.</p>
            
            <p style="text-align: right; font-size: 0.85em; margin: 0 10% 4px 0;"><em>la figura no está dibujada a escala</em></p>
            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 420 280" width="370" height="247" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Marco exterior de la figura -->
                    <rect x="15" y="15" width="390" height="250" fill="none" stroke="#000" stroke-width="1.2" />

                    <!-- Triángulo MBS:
                         M (Miami): x=95, y=140
                         B (Bermudas): x=320, y=45
                         S (San Juan): x=305, y=245
                    -->
                    <polygon points="95,140 320,45 305,245" fill="none" stroke="#000" stroke-width="1.5" />

                    <!-- Arco para el ángulo theta en S -->
                    <!-- S en (305, 245). Lado SB sube a (320, 45): vector (15, -200) -> aprox 85.7° respecto a la horizontal hacia la derecha, o 94.3° respecto a la vertical.
                         Lado SM va hacia (95, 140): vector (-210, -105) -> ángulo aprox 206.5°.
                         Radio arco r = 32 -->
                    <path d="M 302.6,213 A 32 32 0 0 0 276.4,230.7" fill="none" stroke="#000" stroke-width="1.2" />
                    <text x="290" y="228" font-size="16">$\\theta$</text>

                    <!-- Vértices (círculos representando las ciudades) -->
                    <circle cx="95" cy="140" r="4.5" fill="#000" />
                    <circle cx="320" cy="45" r="4.5" fill="#000" />
                    <circle cx="305" cy="245" r="4.5" fill="#000" />

                    <!-- Etiquetas de las ciudades -->
                    <text x="85" y="132" font-size="17" font-weight="bold">M</text>
                    <text x="328" y="42" font-size="17" font-weight="bold">B</text>
                    <text x="316" y="248" font-size="17" font-weight="bold">S</text>

                    <!-- Distancias en los lados -->
                    <!-- Lado MB: punto medio (207.5, 92.5) -->
                    <text x="195" y="80" font-size="15">$1670\\text{ km}$</text>
                    
                    <!-- Lado BS: punto medio (312.5, 145) -->
                    <text x="322" y="150" font-size="15">$1550\\text{ km}$</text>
                    
                    <!-- Lado MS: punto medio (200, 192.5) -->
                    <text x="175" y="210" font-size="15">$1660\\text{ km}$</text>
                </svg>
            </div>

            <p>La siguiente tabla muestra las distancias que hay entre M, B y S, redondeando a tres cifras significativas.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: left; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 16px;">Distancia entre Miami y las Bermudas</td>
                        <td style="border: 1px solid black; padding: 6px 16px; text-align: right;">$1670\\text{ km}$</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 16px;">Distancia entre las Bermudas y San Juan</td>
                        <td style="border: 1px solid black; padding: 6px 16px; text-align: right;">$1550\\text{ km}$</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 16px;">Distancia entre San Juan y Miami</td>
                        <td style="border: 1px solid black; padding: 6px 16px; text-align: right;">$1660\\text{ km}$</td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule el valor de $\\theta$ (el tamaño del ángulo $\\text{M}\\hat{\\text{S}}\\text{B}$).</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el área del Triángulo de las Bermudas.</span>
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
        respuesta: "(a) Por la regla del coseno: \\cos(\\theta) = (1550^2 + 1660^2 - 1670^2) / (2 · 1550 · 1660) = 2372000 / 5146000 ≈ 0.460938... → \\theta ≈ 62.6° (1.09 rad)  (b) Área = (1/2) · 1550 · 1660 · \\sin(62.553...°) ≈ 1.14 · 10^6 km^2 (1 142 000 km^2)"
    };
}
