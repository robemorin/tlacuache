/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 6
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 5.5.1 (Regla del trapecio para aproximación de áreas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Métodos numéricos",
    seccion: "Regla del trapecio para aproximación de áreas",
    titulo: "Emisiones de dióxido de carbono: regla del trapecio y porcentaje de error",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Unos inspectores están investigando las emisiones de dióxido de carbono de una central eléctrica. Sea $R$ el ritmo (en toneladas por hora) al que se está emitiendo dióxido de carbono y sea $t$ el tiempo transcurrido (en horas) desde que se inició la inspección.</p>
            <p>Cuando se representa gráficamente $R$ en función de $t$, la cantidad total de dióxido de carbono emitido viene dada por el área que hay entre el gráfico y el eje $t$ horizontal.</p>
            <p>Se mide el ritmo de emisiones ($R$) a lo largo de dos horas. Los resultados se muestran en la siguiente tabla.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$t$</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">0</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">0,4</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">0,8</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">1,2</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">1,6</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">2</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$R$</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">30</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">50</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">60</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">40</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">20</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">50</td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Utilice la regla del trapecio con intervalos de anchura $0{,}4$ para estimar la cantidad total de dióxido de carbono que se ha emitido durante esas dos horas.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <p>La cantidad real de dióxido de carbono que se emitió durante esas dos horas fue de 72 toneladas.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el porcentaje de error de la estimación que halló en el apartado (a).</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="15" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Regla del trapecio: Área ≈ (h / 2) · [y_0 + 2(y_1 + y_2 + y_3 + y_4) + y_5] = (0.4 / 2) · [30 + 2(50 + 60 + 40 + 20) + 50] = 0.2 · [30 + 340 + 50] = 0.2 · 420 = 84 toneladas  (b) Porcentaje de error = (|84 - 72| / 72) · 100% = (12 / 72) · 100% ≈ 16.7% (16.666...%)"
    };
}
