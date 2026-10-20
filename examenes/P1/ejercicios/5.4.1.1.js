/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 13
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 5.4.1 (Antiderivadas e integrales indefinidas con condición inicial)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Cálculo integral",
    seccion: "Antiderivadas de funciones de potencia",
    titulo: "Antiderivada y análisis de beneficios marginales (Coches eléctricos)",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Una empresa fabrica y vende coches eléctricos. Los beneficios de la empresa ($P$, en miles de dólares) cambian dependiendo del número de coches ($x$) que fabrican al mes.</p>
            <p>La razón de cambio de los beneficios que obtienen al fabricar $x$ coches eléctricos se puede modelizar así:</p>
            
            <p style="text-align: center; margin: 12px 0; font-size: 1.1em;">$\\dfrac{\\mathrm{d}P}{\\mathrm{d}x} = -1{,}6x + 48$, $\\quad x \\geq 0$.</p>
            
            <p>La empresa obtiene unos beneficios de $260$ (mil dólares) cuando fabrican $15$ coches eléctricos.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle una expresión que dé $P$ en función de $x$.</span>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>
            
            <p>La empresa va aumentando con regularidad el número de coches que fabrica.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Describa cómo cambian los beneficios si aumentan la producción por encima de $30$ coches al mes y hasta un máximo de $50$ coches al mes. Justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Integrando: P(x) = ∫ (-1.6x + 48) dx = -0.8x^2 + 48x + C. Usando la condición P(15) = 260: 260 = -0.8(15)^2 + 48(15) + C => 260 = -0.8(225) + 720 + C => 260 = -180 + 720 + C => 260 = 540 + C => C = -280. Por tanto: P(x) = -0.8x^2 + 48x - 280 (o -(4/5)x^2 + 48x - 280).  (b) Para x > 30, dP/dx = -1.6x + 48 < 0 (por ejemplo, en x=30 dP/dx = 0, y para x > 30 la derivada es estrictamente negativa). Justificación: Como la tasa de cambio dP/dx es negativa en el intervalo 30 < x ≤ 50, los beneficios disminuyen (decrecen)."
    };
}
