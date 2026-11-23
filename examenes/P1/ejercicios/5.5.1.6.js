/**
 * Convocatoria: Especulativo / Original IB AI SL Paper 1
 * Código curricular: 5.5.1 (Regla del trapecio para aproximación de áreas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.5. Métodos numéricos",
    seccion: "5.5.1. Regla del trapecio para aproximación de áreas",
    titulo: "Monitoreo de temperatura en un invernadero y grados-hora acumulados",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>En una investigación agrícola sobre el crecimiento de plántulas de tomate, se registra la temperatura interior de un invernadero automatizado. Sea $T$ la temperatura (en grados Celsius, $^{\\circ}\\text{C}$) y sea $t$ el tiempo transcurrido (en horas) desde la medianoche ($t = 0$).</p>
            <p>El estrés térmico acumulado por los cultivos se cuantifica calculando el área comprendida entre la curva de temperatura y el eje horizontal del tiempo.</p>
            <p>Las mediciones registradas durante un período de $12$ horas se muestran en la siguiente tabla:</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$t$ (horas)</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">0</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">3</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">6</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">9</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">12</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">$T$ ($^{\\circ}\\text{C}$)</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">14.0</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">12.5</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">16.0</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">23.5</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">28.0</td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el valor del ancho del intervalo, $h$, y el número de trapecios utilizados para este conjunto de datos.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Utilice la regla del trapecio para estimar el área bajo la curva de temperatura durante este período de $12$ horas.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">A partir del resultado obtenido en el apartado (b), calcule la temperatura media estimada en el invernadero durante estas $12$ horas.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="14" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>
                $h = 3$ y número de trapecios $n = 4$. [A1]
            </li>
            <li>
                Aplicación de la fórmula de la regla del trapecio:<br>
                $$\\text{Área} \\approx \\frac{h}{2} \\Big( y_0 + y_4 + 2(y_1 + y_2 + y_3) \\Big)$$
                $$\\text{Área} \\approx \\frac{3}{2} \\Big( 14.0 + 28.0 + 2(12.5 + 16.0 + 23.5) \\Big)$$ [M1][M1]<br>
                $$\\text{Área} \\approx 1.5 \\cdot (42.0 + 2(52.0)) = 1.5 \\cdot (42.0 + 104.0) = 1.5 \\cdot 146.0 = 219$$ [A1]<br>
                Área estimada $= 219\\text{ }^{\\circ}\\text{C}\\cdot\\text{h}$ (grados-hora).
            </li>
            <li>
                $$\\text{Temperatura media} = \\frac{\\text{Área total}}{\\text{Tiempo total}} = \\frac{219}{12}$$ [M1]<br>
                $$\\text{Temperatura media} = 18.25^{\\circ}\\text{C} \\quad (18.3^{\\circ}\\text{C})$$ [A1] [FT]
            </li>
        </ol>
    `;

    return { html, respuesta };
}
