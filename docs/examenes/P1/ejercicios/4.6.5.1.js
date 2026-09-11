/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 8
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 4.6.5 (Prueba t de Student para medias)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Pruebas de hipótesis",
    seccion: "Prueba t de Student para medias",
    titulo: "Prueba t de Student de dos muestras (Pesos de conejos)",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>En la Universidad de Springfield, se anotaron los pesos (en $\\text{kg}$) de 10 conejos chinchilla y de 10 conejos sable americano. El objetivo era averiguar si, en general, los conejos chinchilla pesan más que los conejos sable americano. Los resultados obtenidos se resumen en la siguiente tabla.</p>
            
            <div style="margin: 15px auto; max-width: 580px; overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr style="background-color: #f5f5f5;">
                        <th style="border: 1px solid #333; padding: 6px; text-align: left;">Peso de los conejos chinchilla (kg)</th>
                        <td style="border: 1px solid #333; padding: 6px;">4,9</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,2</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,1</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,4</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,3</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,6</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,0</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,7</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,5</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,4</td>
                    </tr>
                    <tr>
                        <th style="border: 1px solid #333; padding: 6px; text-align: left;">Peso de los conejos sable americano (kg)</th>
                        <td style="border: 1px solid #333; padding: 6px;">4,2</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,1</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,1</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,2</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,5</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,4</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,5</td>
                        <td style="border: 1px solid #333; padding: 6px;">3,9</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,2</td>
                        <td style="border: 1px solid #333; padding: 6px;">4,0</td>
                    </tr>
                </table>
            </div>

            <p>Deciden realizar una prueba $t$ de Student a un nivel de significación del $5\\%$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la hipótesis nula y la hipótesis alternativa.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor del parámetro $p$ correspondiente a esta prueba.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la conclusión a la que se llega con esta prueba. Dé una razón que justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="15" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) H0: μ_c = μ_s (o μ_c - μ_s = 0, el peso medio de ambos tipos de conejo es igual); H1: μ_c > μ_s (el peso medio de los conejos chinchilla es mayor que el de los sable americano). Prueba de una cola para dos muestras independientes.  (b) Mediante calculadora GDC (2-sample t-test, no agrupada/unpooled): t ≈ 1.834, valor p ≈ 0.0416 (0.04156...).  (c) Puesto que p = 0.0416 < 0.05 (nivel de significación), se rechaza la hipótesis nula H0 en favor de H1. Hay evidencia suficiente para sugerir que los conejos chinchilla pesan más que los conejos sable americano."
    };
}
