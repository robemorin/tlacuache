/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 11
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 4.6.3 (Prueba Chi-cuadrado de bondad de ajuste)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Pruebas de hipótesis",
    seccion: "Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Prueba Chi-cuadrado de bondad de ajuste (Ventas de periódicos)",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Una tienda de periódicos de Singapur está tratando de predecir cuántos ejemplares de <em>The Straits Times</em> va a vender. La tienda crea un modelo para predecir el número de ejemplares que se venderán cada día laborable. Según este modelo, esperan vender todos los días el mismo número de ejemplares.</p>
            <p>Para poner a prueba el modelo, deciden anotar el número de ejemplares que han vendido cada uno de los días laborables de una semana dada. Estos datos se muestran en la siguiente tabla.</p>
            
            <div style="margin: 15px auto; max-width: 520px;">
                <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr style="background-color: #f5f5f5;">
                        <th style="border: 1px solid #333; padding: 6px;">Día</th>
                        <td style="border: 1px solid #333; padding: 6px;">Lunes</td>
                        <td style="border: 1px solid #333; padding: 6px;">Martes</td>
                        <td style="border: 1px solid #333; padding: 6px;">Miércoles</td>
                        <td style="border: 1px solid #333; padding: 6px;">Jueves</td>
                        <td style="border: 1px solid #333; padding: 6px;">Viernes</td>
                    </tr>
                    <tr>
                        <th style="border: 1px solid #333; padding: 6px;">Número de ejemplares vendidos</th>
                        <td style="border: 1px solid #333; padding: 6px;">74</td>
                        <td style="border: 1px solid #333; padding: 6px;">97</td>
                        <td style="border: 1px solid #333; padding: 6px;">91</td>
                        <td style="border: 1px solid #333; padding: 6px;">86</td>
                        <td style="border: 1px solid #333; padding: 6px;">112</td>
                    </tr>
                </table>
            </div>

            <p>Con estos datos, se realiza una prueba de determinación de la bondad del ajuste a un nivel de significación del $5\\%$, para saber si el modelo de la tienda resulta adecuado.</p>
            <p>El valor crítico para esta prueba es $9{,}49$ y las hipótesis son:</p>
            <p style="margin-left: 20px;">$H_0$: Los datos se ajustan bien al modelo.<br>$H_1$: Los datos no se ajustan bien al modelo.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle una estimación de cuántos ejemplares espera vender cada día la tienda.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">
                        <ol type="i" style="margin-top: 5px;">
                            <li>Escriba el número de grados de libertad de esta prueba.</li>
                            <li>Escriba la conclusión a la que se llega con esta prueba. Dé una razón que justifique su respuesta.</li>
                        </ol>
                    </span>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="11" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Total ejemplares = 74 + 97 + 91 + 86 + 112 = 460. Frecuencia esperada por día E = 460 / 5 = 92 ejemplares.  (b)(i) Grados de libertad: df = k - 1 = 5 - 1 = 4.  (b)(ii) Estadístico chi-cuadrado calculado: χ^2 = Σ (O_i - E)^2 / E = [(74-92)^2 + (97-92)^2 + (91-92)^2 + (86-92)^2 + (112-92)^2] / 92 = [324 + 25 + 1 + 36 + 400] / 92 = 786 / 92 ≈ 8.543... (valor p ≈ 0.0736). Conclusión: Dado que χ^2_calc = 8.54 < 9.49 (o valor p = 0.0736 > 0.05), no se rechaza la hipótesis nula H0. Hay evidencia suficiente para aceptar que los datos se ajustan bien al modelo (el número de ejemplares vendidos es uniforme a lo largo de los días laborables)."
    };
}
