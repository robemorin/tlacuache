/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 11
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 2.1.3 (Interpretación de gráficas y variación cuadrática inversa)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Conceptos básicos de funciones",
    seccion: "Interpretación de gráficas",
    titulo: "Variación cuadrática inversa de la intensidad de una sirena",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Si se avista un tiburón cerca de la playa de Brighton, un socorrista activa una sirena para advertir a los bañistas.</p>
            <p>La intensidad del sonido, $I$, de la sirena varía inversamente con el cuadrado de la distancia, $d$, a la sirena, donde $d > 0$.</p>
            <p>Se sabe que a una distancia de $1{,}5\\text{ metros}$ de la sirena, la intensidad sonora es de $4\\text{ W m}^{-2}$ (vatios por metro cuadrado).</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Demuestre que $I = \\dfrac{9}{d^2}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Trace aproximadamente la curva de $I$ en los siguientes ejes, indicando claramente el punto $(1{,}5 , 4)$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="340" height="240" viewBox="0 0 340 240" style="max-width: 100%; height: auto; font-family: sans-serif;">
                    <!-- Cuadrícula tenue -->
                    <defs>
                        <pattern id="grid11" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#eee" stroke-width="1"/>
                        </pattern>
                    </defs>
                    <rect x="40" y="20" width="260" height="180" fill="url(#grid11)"/>

                    <!-- Ejes coordenados -->
                    <!-- Eje I (vertical) en x=40 -->
                    <line x1="40" y1="15" x2="40" y2="215" stroke="#333" stroke-width="1.5"/>
                    <!-- Eje d (horizontal) en y=200 -->
                    <line x1="30" y1="200" x2="310" y2="200" stroke="#333" stroke-width="1.5"/>

                    <!-- Flechas y etiquetas -->
                    <text x="315" y="205" font-size="13" font-style="italic">d</text>
                    <text x="40" y="15" font-size="13" font-style="italic" text-anchor="middle">I</text>

                    <!-- Marcas -->
                    <text x="30" y="205" font-size="11" text-anchor="end">0</text>
                    
                    <!-- Marca I = 20 en y = 30 -->
                    <line x1="36" y1="30" x2="44" y2="30" stroke="#333" stroke-width="1.2"/>
                    <text x="32" y="34" font-size="11" text-anchor="end">20</text>

                    <!-- Marca d = 6 en x = 280 -->
                    <line x1="280" y1="196" x2="280" y2="204" stroke="#333" stroke-width="1.2"/>
                    <text x="280" y="218" font-size="11" text-anchor="middle">6</text>
                </svg>
            </div>

            <p>Mientras nada, Scarlett sólo puede oír la sirena si la intensidad del sonido en su posición es mayor que $1{,}5 \\times 10^{-6}\\text{ W m}^{-2}$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Halle los valores de $d$ en los cuales Scarlett no puede oír la sirena.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="7" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Variación cuadrática inversa: I = k / d^2. Sustituyendo d = 1.5 e I = 4: 4 = k / (1.5)^2 => 4 = k / 2.25 => k = 4 * 2.25 = 9. Por lo tanto, I = 9 / d^2.  (b) Curva decreciente en el primer cuadrante (asíntotas d = 0 e I = 0), pasando claramente por el punto (1.5, 4) y aproximándose al eje horizontal al aumentar d.  (c) Scarlett no puede oír la sirena cuando I ≤ 1.5 * 10^(-6): 9 / d^2 ≤ 1.5 * 10^(-6) => d^2 ≥ 9 / (1.5 * 10^(-6)) = 6 * 10^6 => d ≥ √(6000000) ≈ 2450 m (d ≥ 2449.48... m)."
    };
}
