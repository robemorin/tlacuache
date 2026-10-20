/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 8
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 1.2.3 (Aplicaciones de sucesiones aritméticas y geométricas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Número y Álgebra",
    subtema: "Sucesiones y series",
    seccion: "Aplicaciones de crecimiento y decrecimiento",
    titulo: "Comparación de progresiones lineal y geométrica en un plan de entrenamiento",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Charlie y Daniella comenzaron cada uno un programa de entrenamiento físico. En el día $1$, ambos corrieron $500\\text{ m}$.</p>
            <p>En cada día subsiguiente, Charlie corrió $100\\text{ m}$ más que el día anterior, mientras que Daniella aumentó su distancia un $2\\%$ respecto a la distancia recorrida el día anterior.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule la distancia que corrió:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Charlie en el día $20$ de su programa.</span></li>
                        <li><span class="ib-texto">Daniella en el día $20$ de su programa.</span></li>
                    </ol>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>
            
            <p>En el día $n$ de sus programas de entrenamiento, Daniella corre por primera vez una distancia mayor que Charlie.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el valor de $n$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) Sucesión aritmética: u_n = 500 + (n - 1)*100. En el día 20: u_20 = 500 + 19 * 100 = 2400 m.  (a)(ii) Sucesión geométrica: v_n = 500 * (1.02)^(n - 1). En el día 20: v_20 = 500 * (1.02)^19 ≈ 728 m (728.405... m).  (b) Planteamos la inecuación 500 * (1.02)^(n - 1) > 500 + (n - 1)*100. Resolviendo con calculadora de pantalla gráfica (GDC), la intersección ocurre en n ≈ 184.215... Dado que n debe ser un número entero de día, Daniella supera a Charlie en el día n = 185."
    };
}
