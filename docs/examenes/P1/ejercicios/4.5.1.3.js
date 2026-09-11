/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 10
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 4.5.1 (Variables aleatorias discretas, valor esperado y probabilidad condicionada)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Distribuciones de probabilidad",
    seccion: "Variables aleatorias discretas y valor esperado",
    titulo: "Distribución de probabilidad y valor esperado al lanzar dos dados",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Se juega a un juego donde se lanzan dos dados no trucados y la puntuación obtenida es el mayor de los dos números mostrados. Si ambos números son iguales, entonces la puntuación es dicho número. El diagrama que ilustra los posibles resultados se muestra a continuación:</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.9em;">
                    <tr>
                        <th colspan="2" rowspan="2" style="border: none;"></th>
                        <th colspan="6" style="padding: 4px; border-bottom: 1px solid #333;">Primer dado</th>
                    </tr>
                    <tr style="border-bottom: 2px solid #333;">
                        <th style="width: 28px; padding: 4px;">1</th>
                        <th style="width: 28px; padding: 4px;">2</th>
                        <th style="width: 28px; padding: 4px;">3</th>
                        <th style="width: 28px; padding: 4px;">4</th>
                        <th style="width: 28px; padding: 4px;">5</th>
                        <th style="width: 28px; padding: 4px;">6</th>
                    </tr>
                    <tr>
                        <th rowspan="6" style="padding: 6px; border-right: 1px solid #333; writing-mode: vertical-rl; transform: rotate(180deg);">Segundo dado</th>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">1</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">1</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">2</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">3</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                    <tr>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">2</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">2</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">2</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">3</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                    <tr>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">3</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">3</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">3</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">3</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                    <tr>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">4</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">4</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                    <tr>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">5</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">5</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                    <tr>
                        <th style="padding: 4px 8px; border-right: 2px solid #333;">6</th>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                        <td style="border: 1px solid #ccc; padding: 4px;">6</td>
                    </tr>
                </table>
            </div>

            <p>Sea $T$ la variable aleatoria “la puntuación obtenida en el juego”.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Complete la tabla para mostrar la distribución de probabilidad de $T$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <div style="display: flex; justify-content: center; margin: 12px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr style="border-bottom: 1px solid #333;">
                        <th style="padding: 6px 14px; border-right: 1px solid #333; background: #f8f9fa;">$t$</th>
                        <td style="padding: 6px 12px; width: 45px;">$1$</td>
                        <td style="padding: 6px 12px; width: 45px;">$2$</td>
                        <td style="padding: 6px 12px; width: 45px;">$3$</td>
                        <td style="padding: 6px 12px; width: 45px;">$4$</td>
                        <td style="padding: 6px 12px; width: 45px;">$5$</td>
                        <td style="padding: 6px 12px; width: 45px;">$6$</td>
                    </tr>
                    <tr>
                        <th style="padding: 6px 14px; border-right: 1px solid #333; background: #f8f9fa;">$\\text{P}(T = t)$</th>
                        <td style="padding: 6px 12px; height: 28px;"></td>
                        <td style="padding: 6px 12px;"></td>
                        <td style="padding: 6px 12px;"></td>
                        <td style="padding: 6px 12px;"></td>
                        <td style="padding: 6px 12px;"></td>
                        <td style="padding: 6px 12px;"></td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle la probabilidad de que:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">un jugador obtenga una puntuación de al menos $3$ en el juego.</span></li>
                        <li><span class="ib-texto">un jugador obtenga una puntuación de $6$, sabiendo que obtuvo al menos $3$.</span></li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la puntuación esperada en una partida del juego.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="8" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Distribución de probabilidad: P(T=1) = 1/36, P(T=2) = 3/36, P(T=3) = 5/36, P(T=4) = 7/36, P(T=5) = 9/36, P(T=6) = 11/36.  (b)(i) P(T ≥ 3) = (5 + 7 + 9 + 11)/36 = 32/36 = 8/9 ≈ 0.889.  (b)(ii) P(T = 6 | T ≥ 3) = P(T = 6) / P(T ≥ 3) = (11/36) / (32/36) = 11/32 = 0.34375 ≈ 0.344.  (c) E(T) = Σ t * P(T=t) = (1*1 + 2*3 + 3*5 + 4*7 + 5*9 + 6*11)/36 = (1 + 6 + 15 + 28 + 45 + 66)/36 = 161/36 ≈ 4.47 (4.47222...)."
    };
}
