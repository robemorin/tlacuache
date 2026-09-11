/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 4
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 2.2.1 (Modelos lineales y función inversa)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos lineales",
    seccion: "Ecuaciones de la recta",
    titulo: "Modelado lineal de costo de combustible e inecuaciones",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>El precio de la gasolina en la estación de Leon es de $\\$1{,}50$ por litro. Si un cliente compra un mínimo de $10$ litros, se le aplica un descuento de $\\$5$.</p>
            <p>Esto se puede modelar mediante la siguiente función $L$, que proporciona el costo total al comprar un mínimo de $10$ litros en la estación de Leon:</p>
            <p style="text-align: center; margin: 15px 0;">
                $$L(x) = 1{,}50x - 5, \\quad x \\ge 10$$
            </p>
            <p>donde $x$ es el número de litros de gasolina que compra un cliente.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el costo total de comprar $40$ litros de gasolina en la estación de Leon.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle $L^{-1}(70)$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            
            <p>El precio de la gasolina en la estación de Erica es de $\\$1{,}30$ por litro. Un cliente debe comprar un mínimo de $10$ litros de gasolina. El costo total en la estación de Erica es más barato que en la estación de Leon cuando $x > k$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Halle el valor mínimo de $k$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) L(40) = 1.50(40) - 5 = 60 - 5 = $55.  (b) L(x) = 70 => 1.50x - 5 = 70 => 1.50x = 75 => x = 50 litros. Por tanto, L^-1(70) = 50.  (c) Costo en Erica: E(x) = 1.30x. Buscamos E(x) < L(x) => 1.30x < 1.50x - 5 => 5 < 0.20x => x > 25. Por lo tanto, el valor mínimo de k es 25."
    };
}
