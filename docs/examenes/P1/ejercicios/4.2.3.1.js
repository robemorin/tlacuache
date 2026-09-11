/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 2
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 4.2.3 (Medidas de tendencia central y dispersión)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Estadística descriptiva",
    seccion: "Medidas de tendencia central (media, mediana, moda)",
    titulo: "Estadística descriptiva de temperaturas diarias (moda, media y desviación típica)",
    tipo: 1,
    puntos: 4
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 4]</p>
            <p>Deb utilizó un termómetro para registrar la temperatura máxima diaria durante diez días consecutivos. Sus resultados, en grados Celsius ($^\\circ\\text{C}$), se muestran a continuación:</p>
            <p style="text-align: center; margin: 15px 0; font-size: 1.1em; letter-spacing: 1px;">
                $$14 ,\\; 15 ,\\; 14 ,\\; 11 ,\\; 10 ,\\; 9 ,\\; 14 ,\\; 15 ,\\; 16 ,\\; 13$$
            </p>
            <p>Para este conjunto de datos, halle el valor de:</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">la moda.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">la media.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">la desviación típica.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Moda = 14 (es el valor más frecuente, aparece 3 veces).  (b) Media = (14 + 15 + 14 + 11 + 10 + 9 + 14 + 15 + 16 + 13) / 10 = 131 / 10 = 13.1 °C.  (c) Desviación típica de la población σ_x = 2.21 (2.21133...)."
    };
}
