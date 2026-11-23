// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 4
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 3.4.1 (Sitios, bordes y mediatrices de Voronoi) y 2.2.1 (Ecuaciones de la recta)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Mediatriz entre dos pueblos y ubicación de una carretera",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Tres pueblos, $A$, $B$ y $C$, están representados mediante coordenadas en un mapa, donde los ejes $x$ e $y$ representan las distancias hacia el este y hacia el norte desde un origen, respectivamente, medidas en kilómetros.</p>
            <p>El pueblo $A$ se encuentra en $(-6, -1)$ y el pueblo $B$ se encuentra en $(8, 6)$. Una carretera discurre a lo largo de la mediatriz del segmento $[AB]$. Esta información se muestra en la siguiente figura.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="380" height="240" viewBox="0 0 380 240" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Rosa de los vientos (Norte) -->
                    <line x1="330" y1="50" x2="330" y2="20" stroke="#000" stroke-width="1.5"/>
                    <polygon points="330.15 326.24 334.24" fill="#000"/>
                    <text x="323" y="65" font-size="12">Norte</text>

                    <!-- Ejes o cuadrícula tenue -->
                    <line x1="40" y1="170" x2="340" y2="170" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3.3"/>
                    <line x1="160" y1="20" x2="160" y2="220" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3.3"/>

                    <!-- Segmento AB punteado -->
                    <line x1="80" y1="185" x2="280" y2="90" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4.4"/>

                    <!-- Carretera (mediatriz de AB, perpendicular con pendiente negativa) -->
                    <line x1="120" y1="30" x2="230" y2="220" stroke="#000" stroke-width="2"/>
                    <text x="215" y="235" font-size="14" font-style="italic">carretera</text>

                    <!-- Punto medio M(1, 2.5) -->
                    <circle cx="180" cy="137.5" r="3" fill="#64748b"/>
                    <!-- Símbolo de ángulo recto -->
                    <polyline points="174.127 183.122 189.132" fill="none" stroke="#000" stroke-width="1"/>

                    <!-- Pueblo A(-6, -1) -->
                    <circle cx="80" cy="185" r="4" fill="#000"/>
                    <text x="20" y="200" font-size="14" font-weight="bold">$A(-6, -1)$</text>

                    <!-- Pueblo B(8, 6) -->
                    <circle cx="280" cy="90" r="4" fill="#000"/>
                    <text x="288" y="90" font-size="14" font-weight="bold">$B(8, 6)$</text>

                    <!-- Pueblo C al norte de A en la carretera -->
                    <circle cx="80" cy="70" r="4" fill="#000"/>
                    <text x="65" y="65" font-size="15" font-weight="bold" font-style="italic">C</text>
                    <!-- Línea vertical punteada de A a C indicando que C está justo al norte -->
                    <line x1="80" y1="185" x2="80" y2="70" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3.3"/>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la ecuación de la recta que sigue la carretera.</span>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>

            <p>El pueblo $C$ está situado exactamente al norte del pueblo $A$, y la carretera pasa por el pueblo $C$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle la coordenada $y$ del pueblo $C$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>
                Punto medio de $[AB]$: $M = \\left(\\dfrac{-6 + 8}{2}, \\dfrac{-1 + 6}{2}\\right) = (1 , 2.5)$.
                <br>Pendiente del segmento $[AB]$: $m_{AB} = \\dfrac{6 - (-1)}{8 - (-6)} = \\dfrac{7}{14} = \\dfrac{1}{2} = 0.5$.
                <br>Pendiente de la mediatriz (perpendicular): $m_{\\perp} = -\\dfrac{1}{m_{AB}} = -2$.
                <br>Ecuación punto-pendiente: $y - 2.5 = -2(x - 1) \\implies y = -2x + 4.5$ (o $2x + y - 4.5 = 0$, o $4x + 2y - 9 = 0$).
            </li>
            <li>
                Como el pueblo $C$ está al norte de $A(-6, -1)$, tiene la misma coordenada $x$: $x_C = -6$.
                <br>Sustituyendo $x = -6$ en la ecuación de la carretera:
                <br>$y = -2(-6) + 4.5 = 12 + 4.5 = 16.5$.
            </li>
        </ol>
    `;

    return { html, respuesta };
}
