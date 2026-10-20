/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 1
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 4.6.4 (Prueba Chi-cuadrado de independencia)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen en curso",
    seccion: "Revisión",
    titulo: "Preferencia de dispositivos electrónicos y prueba de independencia Chi-cuadrado",
    tipo: 2,
    puntos: 16
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 16]</p>
            <p>A un grupo de $1280$ alumnos se les preguntó cuál era su dispositivo electrónico preferido. Los resultados, desglosados por grupo de edad, se muestran en la siguiente tabla.</p>
            
            <div style="margin: 15px auto; max-width: 580px; overflow-x: auto;">
                <table class="ib-tabla" style="width: 100%; text-align: center; border-collapse: collapse;">
                    <thead>
                        <tr>
                            <th rowspan="2" style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2; text-align: left;">Dispositivo preferido</th>
                            <th colspan="3" style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2;">Edad</th>
                            <th rowspan="2" style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2;">Total</th>
                        </tr>
                        <tr>
                            <th style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2;">11–13</th>
                            <th style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2;">14–16</th>
                            <th style="border: 1px solid #444; padding: 6px; background-color: #f2f2f2;">17–18</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid #444; padding: 6px; text-align: left;">Computadora portátil</td>
                            <td style="border: 1px solid #444; padding: 6px;">143</td>
                            <td style="border: 1px solid #444; padding: 6px;">160</td>
                            <td style="border: 1px solid #444; padding: 6px;">153</td>
                            <td style="border: 1px solid #444; padding: 6px; font-weight: bold;">456</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #444; padding: 6px; text-align: left;">Tableta</td>
                            <td style="border: 1px solid #444; padding: 6px;">205</td>
                            <td style="border: 1px solid #444; padding: 6px;">224</td>
                            <td style="border: 1px solid #444; padding: 6px;">131</td>
                            <td style="border: 1px solid #444; padding: 6px; font-weight: bold;">560</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #444; padding: 6px; text-align: left;">Teléfono móvil</td>
                            <td style="border: 1px solid #444; padding: 6px;">72</td>
                            <td style="border: 1px solid #444; padding: 6px;">128</td>
                            <td style="border: 1px solid #444; padding: 6px;">64</td>
                            <td style="border: 1px solid #444; padding: 6px; font-weight: bold;">264</td>
                        </tr>
                        <tr style="font-weight: bold; background-color: #fafafa;">
                            <td style="border: 1px solid #444; padding: 6px; text-align: left;">Total</td>
                            <td style="border: 1px solid #444; padding: 6px;">420</td>
                            <td style="border: 1px solid #444; padding: 6px;">512</td>
                            <td style="border: 1px solid #444; padding: 6px;">348</td>
                            <td style="border: 1px solid #444; padding: 6px;">1280</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Se elige al azar a un alumno del grupo. Calcule la probabilidad de que el alumno:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Prefiera una tableta.</span></li>
                        <li><span class="ib-texto">Pertenezca al grupo de edad de 11–13 años y prefiera un teléfono móvil.</span></li>
                        <li><span class="ib-texto">Prefiera una computadora portátil sabiendo que pertenece al grupo de edad de 17–18 años.</span></li>
                        <li><span class="ib-texto">Prefiera una tableta o pertenezca al grupo de edad de 14–16 años. <span class="ib-puntos">[9]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>Para determinar si hay independencia, se realizó una prueba (contraste) de $\\chi^2$ con los datos obtenidos, a un nivel de significación del $1\\,\\%$. El valor crítico para esta prueba es $13{,}277$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li><span class="ib-texto">Indique la hipótesis nula y la hipótesis alternativa. <span class="ib-puntos">[1]</span></span></li>
                <li><span class="ib-texto">Escriba el número de grados de libertad. <span class="ib-puntos">[1]</span></span></li>
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Escriba el estadístico de la prueba $\\chi^2$.</span></li>
                        <li><span class="ib-texto">Escriba el valor del parámetro $p$.</span></li>
                        <li><span class="ib-texto">Indique cuál es la conclusión de la prueba en el contexto de la pregunta. Dé una razón que justifique su respuesta. <span class="ib-puntos">[5]</span></span></li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    const respuesta = `
        <div class="respuesta-ib">
            <p><strong>Respuesta de la Pregunta ${i}</strong></p>
            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$\\mathrm{P}(\\text{Tableta}) = \\dfrac{560}{1280} = \\dfrac{7}{16} = 0{,}4375$</li>
                        <li>$\\mathrm{P}(11\\text{–}13 \\cap \\text{Móvil}) = \\dfrac{72}{1280} = \\dfrac{9}{160} = 0{,}05625$</li>
                        <li>$\\mathrm{P}(\\text{Portátil} \\mid 17\\text{–}18) = \\dfrac{153}{348} = \\dfrac{51}{116} \\approx 0{,}439655... \\approx 0{,}440$</li>
                        <li>$\\mathrm{P}(\\text{Tableta} \\cup 14\\text{–}16) = \\dfrac{560 + 512 - 224}{1280} = \\dfrac{848}{1280} = \\dfrac{53}{80} = 0{,}6625$</li>
                    </ol>
                </li>
                <li>
                    $H_0$: El dispositivo preferido y el grupo de edad son independientes (o no hay asociación entre el dispositivo preferido y la edad).<br>
                    $H_1$: El dispositivo preferido y el grupo de edad no son independientes (o hay una asociación entre ellos).
                </li>
                <li>$\\text{Grados de libertad} = (3 - 1)(3 - 1) = 2 \\times 2 = 4$</li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$\\chi^2_{\\text{calc}} \\approx 23{,}3$ ($23{,}3258...$)</li>
                        <li>$p \\approx 0{,}000109$ ($1{,}09 \\times 10^{-4}$)</li>
                        <li>Puesto que $\\chi^2_{\\text{calc}} = 23{,}3 > 13{,}277$ (o dado que el valor $p = 0{,}000109 < 0{,}01$), se **rechaza** la hipótesis nula $H_0$.<br>
                        Existe evidencia suficiente para concluir que el dispositivo preferido y el grupo de edad **no son independientes** (están asociados).</li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    return { html, respuesta };
}
