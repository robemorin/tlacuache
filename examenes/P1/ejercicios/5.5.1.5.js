/**
 * Convocatoria: Especulativo / Original IB AI SL
 * Examen: Mathematics Applications and Interpretation SL - Paper 2
 * Código curricular asignado: 5.5.1 (Regla del trapecio para aproximación de áreas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.5. Métodos numéricos",
    seccion: "5.5.1. Regla del trapecio para aproximación de áreas",
    titulo: "Flujo de agua contaminada: regla del trapecio y porcentaje de error con CPG (GDC)",
    tipo: 2,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Un equipo de ecólogos marinos está monitoreando la tasa de flujo de agua contaminada que ingresa a un humedal costero a través de un canal tras la rotura parcial de una compuerta de drenaje.</p>
            <p>La tasa de flujo de agua, $R(t)$, medida en miles de metros cúbicos por hora ($\\text{miles de }\\text{m}^3\\text{/h}$), se modela mediante la función:</p>
            <p style="text-align: center;">$$R(t) = \\frac{18t}{t^2 + 4} + 1{,}5, \\quad 0 \\le t \\le 6$$</p>
            <p>donde $t$ es el tiempo transcurrido en horas desde las 08:00 ($t = 0$).</p>
            <p>Para estimar el volumen total de agua contaminada que ingresó al humedal entre las 08:00 y las 14:00 ($t = 6$), los ecólogos deciden aplicar la regla del trapecio con $n = 3$ intervalos de igual anchura.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule el valor de la anchura de cada intervalo, $h$, y complete la siguiente tabla de valores para $R(t)$, redondeando cada valor a tres cifras significativas cuando sea necesario.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$t$ (horas)</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">0</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">2</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">4</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">6</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$R(t)$</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">1,5</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">&nbsp;</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">&nbsp;</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">&nbsp;</td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Aplique la regla del trapecio para estimar el volumen total de agua, en miles de metros cúbicos, que ingresó al humedal durante las primeras $6$ horas.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Utilizando su calculadora de pantalla gráfica (CPG/GDC):</span>
                    <ol class="ib-lista" type="i">
                        <li>
                            <span class="ib-texto">Calcule el valor exacto del volumen total de agua ingresada evaluando $\\displaystyle \\int_{0}^{6} R(t)\\,\\mathrm{d}t$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">Determine el porcentaje de error de la estimación obtenida mediante la regla del trapecio respecto al valor obtenido con la CPG.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>
                $h = \\dfrac{6 - 0}{3} = 2$ [A1]<br>
                Valores calculados:
                <ul>
                    <li>$R(2) = \\dfrac{18(2)}{2^2 + 4} + 1{,}5 = 6$</li>
                    <li>$R(4) = \\dfrac{18(4)}{4^2 + 4} + 1{,}5 = 5{,}1$</li>
                    <li>$R(6) = \\dfrac{18(6)}{6^2 + 4} + 1{,}5 = 4{,}2$</li>
                </ul>
                Tabla completada con $6$, $5{,}1$ y $4{,}2$. [A1]
            </li>
            <li>
                Regla del trapecio:<br>
                $$\\text{Área} \\approx \\frac{h}{2} \\Big( y_0 + y_3 + 2(y_1 + y_2) \\Big)$$
                $$V \\approx \\frac{2}{2} \\Big( 1{,}5 + 4{,}2 + 2(6 + 5{,}1) \\Big)$$ [M1][M1]<br>
                $$V \\approx 5{,}7 + 2(11{,}1) = 27{,}9\\text{ miles de }\\text{m}^3$$ [A1]
            </li>
            <li>
                <ol type="i">
                    <li>Evaluación en CPG (GDC):
                        $$\\int_{0}^{6} \\left(\\frac{18t}{t^2 + 4} + 1{,}5\\right)\\,\\mathrm{d}t \\approx 29{,}7233\\dots = 29{,}7\\text{ miles de }\\text{m}^3$$ [A1]
                    </li>
                    <li>Porcentaje de error:
                        $$\\varepsilon = \\left| \\frac{27{,}9 - 29{,}7233\\dots}{29{,}7233\\dots} \\right| \\times 100\\%$$ [M1]<br>
                        $$\\varepsilon \\approx 6{,}13\\%$$ [A1]
                    </li>
                </ol>
            </li>
        </ol>
    `;

    return { html, respuesta };
}
