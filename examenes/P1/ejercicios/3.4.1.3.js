/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 6
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 3.4.1 (Mediatrices y diagramas de Voronoi)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Diagramas de Voronoi",
    seccion: "Sitios, regiones, bordes y vértices",
    titulo: "Mediatriz e intersección con recta (Parada de autobús entre colegios)",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Dos colegios aparecen representados por los puntos $A(2, 20)$ y $B(14, 24)$ en el siguiente gráfico. Una carretera, representada por la recta $R$ cuya ecuación es $-x + y = 4$, pasa cerca de esos colegios. Le piden a un arquitecto que determine la ubicación de una nueva parada de autobús en esa carretera, de tal modo que esté a la misma distancia de los dos colegios.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <svg viewBox="0 0 360 360" width="300" height="300" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Cuadrícula 28 x 28 -->
                    <defs>
                        <pattern id="grid6" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e0e0e0" stroke-width="0.8"/>
                        </pattern>
                    </defs>
                    
                    <!-- Fondo cuadrícula: de x=40 a 320 (ancho 280 para 28 unidades, 10px por unidad) -->
                    <!-- Eje Y de y=40 (28) a y=320 (0) -->
                    <rect x="40" y="40" width="280" height="280" fill="url(#grid6)" stroke="#999" stroke-width="1" />
                    
                    <!-- Ejes coordenados -->
                    <!-- Eje Y en x=40 -->
                    <line x1="40" y1="320" x2="40" y2="30" stroke="#000" stroke-width="1.5" />
                    <text x="30" y="25" font-size="14" font-style="italic">y</text>
                    
                    <!-- Eje X en y=320 -->
                    <line x1="40" y1="320" x2="330" y2="320" stroke="#000" stroke-width="1.5" />
                    <text x="335" y="325" font-size="14" font-style="italic">x</text>
                    
                    <!-- Ticks y etiquetas de 4 en 4 (cada 4 unidades = 40px) -->
                    <!-- Y: 0(320), 4(280), 8(240), 12(200), 16(160), 20(120), 24(80), 28(40) -->
                    <text x="30" y="324" font-size="12" text-anchor="end">0</text>
                    <text x="30" y="284" font-size="12" text-anchor="end">4</text>
                    <text x="30" y="244" font-size="12" text-anchor="end">8</text>
                    <text x="30" y="204" font-size="12" text-anchor="end">12</text>
                    <text x="30" y="164" font-size="12" text-anchor="end">16</text>
                    <text x="30" y="124" font-size="12" text-anchor="end">20</text>
                    <text x="30" y="84" font-size="12" text-anchor="end">24</text>
                    <text x="30" y="44" font-size="12" text-anchor="end">28</text>
                    
                    <!-- X: 4(80), 8(120), 12(160), 16(200), 20(240), 24(280) -->
                    <text x="80" y="338" font-size="12" text-anchor="middle">4</text>
                    <text x="120" y="338" font-size="12" text-anchor="middle">8</text>
                    <text x="160" y="338" font-size="12" text-anchor="middle">12</text>
                    <text x="200" y="338" font-size="12" text-anchor="middle">16</text>
                    <text x="240" y="338" font-size="12" text-anchor="middle">20</text>
                    <text x="280" y="338" font-size="12" text-anchor="middle">24</text>
                    
                    <!-- Recta R: -x + y = 4  => y = x + 4. Pasa por (0,4)->(40,280) y (24,28)->(280,40) -->
                    <line x1="40" y1="280" x2="280" y2="40" stroke="#000" stroke-width="1.8" />
                    <text x="225" y="85" font-size="14" font-weight="bold">R</text>
                    
                    <!-- Puntos A(2, 20) y B(14, 24) -->
                    <!-- A: x=2 -> 40 + 20 = 60; y=20 -> 320 - 200 = 120 -->
                    <circle cx="60" cy="120" r="4" fill="#000" />
                    <text x="65" y="115" font-size="14" font-weight="bold">A</text>
                    
                    <!-- B: x=14 -> 40 + 140 = 180; y=24 -> 320 - 240 = 80 -->
                    <circle cx="180" cy="80" r="4" fill="#000" />
                    <text x="185" y="75" font-size="14" font-weight="bold">B</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la ecuación de la mediatriz de $[AB]$. Dé la ecuación en la forma $y = mx + c$.</span>
                    <span class="ib-mark">[5]</span>
                </li>
                <li>
                    <span class="ib-texto">Determine las coordenadas del punto de $R$ donde habría que colocar la parada de autobús.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
                    <div>Continua la la siguiente hoja...</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;"><p><strong>... Continua ${i}.</strong> </p><tlacuache-renglon n="30" color="gray" alto="30"/></div>
    `;

    return {
        html: html,
        respuesta: "(a) Punto medio de [AB]: M = ((2+14)/2, (20+24)/2) = (8, 22). Gradiente de AB: m_AB = (24-20)/(14-2) = 4/12 = 1/3. Gradiente perpendicular: m_perp = -3. Ecuación: y - 22 = -3(x - 8) => y = -3x + 24 + 22 => y = -3x + 46.  (b) Intersección con R (y = x + 4): x + 4 = -3x + 46 => 4x = 42 => x = 10.5. Luego y = 10.5 + 4 = 14.5. Coordenadas de la parada: (10.5, 14.5) o (21/2, 29/2)."
    };
}
