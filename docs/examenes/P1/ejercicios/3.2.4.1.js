/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 9
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 3.2.4 (Área de triángulos y límites de error/aproximación)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Trigonometría",
    seccion: "Área del triángulo",
    titulo: "Área máxima posible de un terreno triangular con cotas de error",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Un terreno triangular $ABC$ es tal que $AB = 56\\text{ m}$ y $BC = 82\\text{ m}$, ambas longitudes medidas con una precisión del metro más cercano, y el ángulo en $B$ es igual a $105^\\circ$, medido con una precisión de los $5^\\circ$ más cercanos.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="280" height="150" viewBox="0 0 280 150" style="max-width: 100%; height: auto; font-family: sans-serif;">
                    <!-- Triángulo con ángulo obtuso en B (~105 deg) -->
                    <!-- Vértices: B en (70, 120), C en (250, 120), A en (30, 40) -->
                    <polygon points="70,120 250,120 30,40" fill="#f8f9fa" stroke="#1a73e8" stroke-width="2"/>
                    
                    <!-- Arco del ángulo B -->
                    <path d="M 85 120 A 15 15 0 0 0 63 105" fill="none" stroke="#d93025" stroke-width="1.5"/>
                    <text x="75" y="112" font-size="11" fill="#d93025">105°</text>

                    <!-- Etiquetas de vértices -->
                    <text x="20" y="35" font-size="14" font-weight="bold">A</text>
                    <text x="68" y="140" font-size="14" font-weight="bold">B</text>
                    <text x="255" y="125" font-size="14" font-weight="bold">C</text>

                    <!-- Medidas de lados -->
                    <text x="35" y="85" font-size="12" fill="#333" font-weight="bold">56</text>
                    <text x="155" y="138" font-size="12" fill="#333" font-weight="bold">82</text>
                    <text x="10" y="15" font-size="10" fill="#777" font-style="italic">la figura no está a escala</text>
                </svg>
            </div>

            <p>Calcule el área máxima posible del terreno.</p>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "Límites de los lados y el ángulo: AB medido al metro más cercano => límite superior AB_max = 56.5 m. BC medido al metro más cercano => límite superior BC_max = 82.5 m. Ángulo B medido a los 5° más cercanos => intervalo [102.5°, 107.5°]. Dado que en el segundo cuadrante el seno es una función decreciente, sen(B) alcanza su valor máximo en el menor ángulo posible: B = 102.5° (sen(102.5°) ≈ 0.9763 > sen(107.5°) ≈ 0.9537). Área máxima = 0.5 * AB_max * BC_max * sen(102.5°) = 0.5 * 56.5 * 82.5 * sen(102.5°) ≈ 2280 m^2 (2275.37... m^2)."
    };
}
