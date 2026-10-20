/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 6
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 4.6.5 (Prueba t de Student para dos muestras independientes)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Pruebas de hipótesis",
    seccion: "Prueba t de Student para medias",
    titulo: "Prueba t de Student para el peso medio de huevos de gansos",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Arriane cría gansos en su granja. Afirma que el peso medio de los huevos de sus gansos negros es menor que el peso medio de los huevos de sus gansos blancos.</p>
            <p>Registró el peso de los huevos, en gramos, a partir de una muestra aleatoria de gansos. Los datos se presentan en la siguiente tabla:</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr style="border-bottom: 1px solid #333;">
                        <td style="padding: 6px 12px; text-align: left; font-weight: bold; border-right: 1px solid #333;">Pesos de huevos de gansos negros</td>
                        <td style="padding: 6px 10px;">136</td>
                        <td style="padding: 6px 10px;">134</td>
                        <td style="padding: 6px 10px;">142</td>
                        <td style="padding: 6px 10px;">141</td>
                        <td style="padding: 6px 10px;">128</td>
                        <td style="padding: 6px 10px;">126</td>
                    </tr>
                    <tr>
                        <td style="padding: 6px 12px; text-align: left; font-weight: bold; border-right: 1px solid #333;">Pesos de huevos de gansos blancos</td>
                        <td style="padding: 6px 10px;">135</td>
                        <td style="padding: 6px 10px;">138</td>
                        <td style="padding: 6px 10px;">141</td>
                        <td style="padding: 6px 10px;">140</td>
                        <td style="padding: 6px 10px;">136</td>
                        <td style="padding: 6px 10px;">134</td>
                    </tr>
                </table>
            </div>

            <p>Con el fin de contrastar su afirmación, Arriane realiza una prueba $t$ a un nivel de significación del $10\\%$. Se asume que los pesos de los huevos siguen una distribución normal y que las dos muestras tienen varianzas iguales.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Enuncie, con palabras, la hipótesis nula.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Calcule el valor $p$ para esta prueba.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Indique si el resultado de la prueba respalda la afirmación de Arriane. Justifique su razonamiento.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="14" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) El peso medio de los huevos de los gansos negros es igual al peso medio de los huevos de los gansos blancos (o no hay diferencia entre las medias de ambos grupos).  (b) Prueba t para dos muestras (unilateral, varianzas iguales/pooled): p-valor = 0.177 (0.176953...).  (c) Puesto que p-valor = 0.177 > 0.10 (nivel de significación), no se rechaza la hipótesis nula (H_0). Por lo tanto, no hay evidencia suficiente para respaldar la afirmación de Arriane."
    };
}
