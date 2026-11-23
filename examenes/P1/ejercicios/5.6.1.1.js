// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 6
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 5.6.1 (Regla del trapecio) y 5.5.2 (Integración definida y cálculo de áreas)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Cálculo",
    subtema: "5.6. Aproximación de áreas",
    seccion: "5.6.1. Regla del trapecio",
    titulo: "Regla del trapecio e integración definida en obra de arte moderno",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Una pintura de arte moderno está contenida en un marco cuadrado. La pintura tiene una región sombreada delimitada por una curva suave y una línea horizontal.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="340" height="260" viewBox="0 0 340 260" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Marco exterior cuadrado: de (70, 30) a (270, 230) -> lado 200 px (3m x 3m) -->
                    <!-- Coordenadas: x va de -1 a 2 (ancho 3m), y va de -1 a 2 (alto 3m) -->
                    <!-- Escala: 200/3 = 66.67 px/m. Origen (0.0) en x = 70 + 66.67 = 136.67, y = 30 + 133.33 = 163.33 -->
                    <rect x="70" y="30" width="200" height="200" fill="#fff" stroke="#000" stroke-width="2"/>

                    <!-- Eje x (línea horizontal y=0) -->
                    <line x1="70" y1="163" x2="270" y2="163" stroke="#000" stroke-width="1.2"/>

                    <!-- Curva cúbica y región sombreada: y = (-x^3 - 3x^2 + 4x + 12)/10 desde x=-1 hasta x=2 -->
                    <!-- En x=-1: y=0.6 -> en px: x=70, y=163 - 0.6*66.67 = 123 -->
                    <!-- En x=0: y=1.2 -> x=137, y=163 - 1.2*66.67 = 83 -->
                    <!-- En x=1: y=1.2 -> x=203, y=163 - 1.2*66.67 = 83 -->
                    <!-- En x=2: y=0 -> x=270, y=163 -->
                    <path d="M 70 123 C 110 70, 160 70, 203 83 C 225 90, 250 120, 270 163 L 70 163 Z" fill="#cbd5e1" stroke="#000" stroke-width="1.8"/>

                    <!-- Vértices del marco -->
                    <circle cx="70" cy="230" r="3" fill="#000"/>
                    <text x="5" y="245" font-size="13" font-weight="bold">$(-1 , -1)$</text>

                    <circle cx="270" cy="30" r="3" fill="#000"/>
                    <text x="275" y="30" font-size="13" font-weight="bold">$(2 , 2)$</text>
                </svg>
            </div>

            <p>Cuando la pintura se sitúa sobre unos ejes coordenados de modo que la esquina inferior izquierda tenga coordenadas $(-1, -1)$ y la esquina superior derecha tenga coordenadas $(2, 2)$, la curva se puede modelizar mediante $y = f(x)$ y la línea horizontal mediante el eje $x$. Las distancias están medidas en metros.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Utilice la regla del trapecio, con los valores dados en la siguiente tabla, para estimar aproximadamente el área de la región sombreada.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <table class="ib-tabla" style="margin: 10px auto 15px auto; border-collapse: collapse; text-align: center; width: 280px;">
                <tbody>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th style="padding: 5px 12px; background-color: #f8fafc;">$x$</th>
                        <td style="padding: 5px 12px;">$-1$</td>
                        <td style="padding: 5px 12px;">$0$</td>
                        <td style="padding: 5px 12px;">$1$</td>
                        <td style="padding: 5px 12px;">$2$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <th style="padding: 5px 12px; background-color: #f8fafc;">$y$</th>
                        <td style="padding: 5px 12px;">$0.6$</td>
                        <td style="padding: 5px 12px;">$1.2$</td>
                        <td style="padding: 5px 12px;">$1.2$</td>
                        <td style="padding: 5px 12px;">$0$</td>
                    </tr>
                </tbody>
            </table>

            <p>El artista utilizó la ecuación $y = \\dfrac{-x^3 - 3x^2 + 4x + 12}{10}$ para trazar la curva.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el área exacta de la región sombreada en la pintura.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el área de la región no sombreada en la pintura.</span>
                    <span class="ib-mark">[2]</span>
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
            <li>El ancho de cada intervalo es $h = 1\\text{ m}$. Aplicando la regla del trapecio:
            <br>$\\text{Área} \\approx \\dfrac{1}{2} \\Big( (y_0 + y_3) + 2(y_1 + y_2) \\Big) = \\dfrac{1}{2} \\Big( (0.6 + 0) + 2(1.2 + 1.2) \\Big) = \\dfrac{1}{2}(0.6 + 4.8) = 2.7\\text{ m}^2$.</li>
            <li>Integrando de forma exacta entre $x = -1$ y $x = 2$:
            <br>$$\\text{Área} = \\int_{-1}^{2} \\frac{-x^3 - 3x^2 + 4x + 12}{10} \\, \\mathrm{d}x = \\frac{1}{10} \\left[ -\\frac{x^4}{4} - x^3 + 2x^2 + 12x \\right]_{-1}^{2} = 2.925\\text{ m}^2$$</li>
            <li>El marco cuadrado mide de $-1$ a $2$ en ambos ejes, es decir, lado $= 3\\text{ m}$.
            <br>Área total del cuadro $= 3 \\times 3 = 9\\text{ m}^2$.
            <br>Área no sombreada $= 9 - 2.925 = 6.075\\text{ m}^2$ (o $6.08\\text{ m}^2$ con 3 c.s.).</li>
        </ol>
    `;

    return { html, respuesta };
}
