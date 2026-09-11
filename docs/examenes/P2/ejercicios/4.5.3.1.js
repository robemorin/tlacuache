/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 4
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 4.5.3 (Distribución Normal y Binomial combinadas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Distribuciones de probabilidad",
    seccion: "Distribución Normal",
    titulo: "Distribución normal e inferencia binomial (Pesos de gatos persas)",
    tipo: 1,
    puntos: 14
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 14]</p>
            <p>Se sabe que los pesos de los gatos persas macho siguen una distribución normal de media $6{,}1\\text{ kg}$ y varianza igual a $0{,}5^2\\text{ kg}^2$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Dibuje aproximadamente una figura donde se muestre esta información.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la proporción de gatos persas macho que pesan entre $5{,}5\\text{ kg}$ y $6{,}5\\text{ kg}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>De esta población se toma un grupo de $80$ gatos persas macho.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Determine el número esperado de gatos de este grupo cuyo peso será menor de $5{,}3\\text{ kg}$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Se halla que $12$ de los gatos pesan más de $x\\text{ kg}$. Estime el valor de $x$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Se escogen al azar diez de estos gatos. Halle la probabilidad de que exactamente uno de ellos pese más de $6{,}25\\text{ kg}$.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Curva de campana simétrica centrada en μ = 6.1 kg, con puntos de inflexión en 5.6 kg y 6.6 kg (desviación típica σ = 0.5 kg). (b) X ~ N(6.1, 0.5^2). P(5.5 < X < 6.5) = normalcdf(5.5, 6.5, 6.1, 0.5) ≈ 0.67307... ≈ 0.673 (o 67.3%). (c) P(X < 5.3) = normalcdf(-1E99, 5.3, 6.1, 0.5) ≈ 0.054799... Número esperado = 80 * 0.054799... ≈ 4.38 gatos (o 4 gatos). (d) Proporción en la cola superior: 12 / 80 = 0.15. Por tanto P(X > x) = 0.15 => P(X < x) = 0.85. Con GDC (invNorm(0.85, 6.1, 0.5)): x ≈ 6.618... kg ≈ 6.62 kg. (e) Probabilidad individual de pesar más de 6.25 kg: p = P(X > 6.25) = normalcdf(6.25, 1E99, 6.1, 0.5) ≈ 0.382088... Para una muestra de n = 10 gatos con distribución binomial Y ~ B(10, p): P(Y = 1) = binompdf(10, 0.382088..., 1) ≈ 0.04692... ≈ 0.0469 (o 4.69%)."
    };
}
