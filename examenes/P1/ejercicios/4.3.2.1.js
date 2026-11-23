// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 10
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 4.3.2 (Diagramas de árbol y probabilidad condicional)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Distribuciones de probabilidad",
    seccion: "4.3.2. Probabilidad condicional y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicional de calcetines",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Karl tiene tres calcetines marrones y cuatro calcetines negros en su cajón. Extrae al azar dos calcetines del cajón sin reposición.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Complete el siguiente diagrama de árbol escribiendo las probabilidades que faltan sobre las dos ramas en blanco.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="420" height="230" viewBox="0 0 420 230" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Encabezados de etapa -->
                    <text x="140" y="25" font-size="13" font-weight="bold" text-anchor="middle">primer calcetín</text>
                    <text x="280" y="25" font-size="13" font-weight="bold" text-anchor="middle">segundo calcetín</text>

                    <!-- Nodo raíz (40, 120) -->
                    <circle cx="40" cy="120" r="3" fill="#000"/>

                    <!-- Rama 1: Marrón (arriba) a (160, 75) -->
                    <line x1="40" y1="120" x2="160" y2="75" stroke="#000" stroke-width="1.5"/>
                    <text x="90" y="90" font-size="13" text-anchor="middle">$\\frac{3}{7}$</text>
                    <text x="175" y="80" font-size="13">marrón</text>

                    <!-- Subramas desde Marrón (160, 75) -->
                    <!-- a Marrón (280, 50) -->
                    <line x1="215" y1="75" x2="295" y2="50" stroke="#000" stroke-width="1.5"/>
                    <text x="250" y="55" font-size="13" text-anchor="middle">$\\frac{2}{6}$</text>
                    <text x="305" y="55" font-size="13">marrón</text>

                    <!-- a Negro (280, 100) -->
                    <line x1="215" y1="75" x2="295" y2="100" stroke="#000" stroke-width="1.5"/>
                    <text x="250" y="105" font-size="13" text-anchor="middle">$\\frac{4}{6}$</text>
                    <text x="305" y="105" font-size="13">negro</text>

                    <!-- Rama 1: Negro (abajo) a (160, 165) -->
                    <line x1="40" y1="120" x2="160" y2="165" stroke="#000" stroke-width="1.5"/>
                    <text x="90" y="155" font-size="13" text-anchor="middle">$\\frac{4}{7}$</text>
                    <text x="175" y="170" font-size="13">negro</text>

                    <!-- Subramas desde Negro (160, 165) -->
                    <!-- a Marrón (280, 140) [EN BLANCO] -->
                    <line x1="205" y1="165" x2="295" y2="140" stroke="#000" stroke-width="1.5"/>
                    <rect x="235" y="130" width="30" height="20" fill="#fff" stroke="#94a3b8" stroke-dasharray="2.2"/>
                    <text x="305" y="145" font-size="13">marrón</text>

                    <!-- a Negro (280, 190) [EN BLANCO] -->
                    <line x1="205" y1="165" x2="295" y2="190" stroke="#000" stroke-width="1.5"/>
                    <rect x="235" y="180" width="30" height="20" fill="#fff" stroke="#94a3b8" stroke-dasharray="2.2"/>
                    <text x="305" y="195" font-size="13">negro</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle la probabilidad de que Karl extraiga dos calcetines del mismo color.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Sabiendo que Karl ha extraído dos calcetines del mismo color, halle la probabilidad de que los dos calcetines sean marrones.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Las dos probabilidades faltantes en la segunda extracción tras haber salido negro son:
            <br>Rama a marrón: $\\dfrac{3}{6}$ (o $\\dfrac{1}{2}$).
            <br>Rama a negro: $\\dfrac{3}{6}$ (o $\\dfrac{1}{2}$).</li>
            <li>Multiplicando las ramas de resultados idénticos y sumando:
            <br>$$P(\\text{mismo color}) = P(M, M) + P(N, N) = \\left(\\frac{3}{7} \\times \\frac{2}{6}\\right) + \\left(\\frac{4}{7} \\times \\frac{3}{6}\\right) = \\frac{6}{42} + \\frac{12}{42} = \\frac{18}{42} = \\frac{3}{7} \\approx 0.429 \\quad (42.9\\,\\%)$$</li>
            <li>Aplicando la definición de probabilidad condicional:
            <br>$$P(M, M \\mid \\text{mismo color}) = \\frac{P(M, M)}{P(\\text{mismo color})} = \\frac{\\frac{6}{42}}{\\frac{18}{42}} = \\frac{6}{18} = \\frac{1}{3} \\approx 0.333 \\quad (33.3\\,\\%)$$</li>
        </ol>
    `;

    return { html, respuesta };
}
