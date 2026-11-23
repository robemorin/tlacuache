// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 9
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 4.3.1 (Probabilidad de sucesos independientes) y 4.3.4 (Valor esperado y juego justo)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Distribuciones de probabilidad",
    seccion: "4.3.4. Valor esperado y juego justo",
    titulo: "Probabilidad y valor esperado en juego de derribar botellas",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Taizo juega a un juego en el que lanza una pelota para tratar de derribar dos botellas que hay encima de una mesa. La probabilidad de que derribe alguna botella en una partida dada se muestra en la siguiente tabla.</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; width: 340px;">
                <thead>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th style="padding: 6px 12px; text-align: left;">Número de botellas derribadas</th>
                        <th style="padding: 6px 12px;">$0$</th>
                        <th style="padding: 6px 12px;">$1$</th>
                        <th style="padding: 6px 12px;">$2$</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 2px solid #000;">
                        <th style="padding: 6px 12px; text-align: left;">Probabilidad</th>
                        <td style="padding: 6px 12px;">$0{,}5$</td>
                        <td style="padding: 6px 12px;">$0{,}4$</td>
                        <td style="padding: 6px 12px;">$0{,}1$</td>
                    </tr>
                </tbody>
            </table>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Taizo juega dos partidas, que son independientes la una de la otra. Halle la probabilidad de que Taizo derribe en total dos botellas.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>

            <p>En una partida dada, Taizo ganará $k$ puntos si derriba dos botellas, ganará $4$ puntos si derriba una botella y perderá $8$ puntos si no derriba ninguna botella.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el valor de $k$ para el cual el juego es justo.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Las combinaciones para derribar $2$ botellas en dos partidas independientes son $(0, 2)$, $(1, 1)$ y $(2, 0)$:
            <br>$P(\\text{total } 2) = (0{,}5 \\times 0{,}1) + (0{,}4 \\times 0{,}4) + (0{,}1 \\times 0{,}5) = 0{,}05 + 0{,}16 + 0{,}05 = 0{,}26$.</li>
            <li>Para que el juego sea justo, el valor esperado debe ser igual a cero ($E(X) = 0$):
            <br>$E(X) = -8(0{,}5) + 4(0{,}4) + k(0{,}1) = 0$
            <br>$-4 + 1{,}6 + 0{,}1k = 0 \\implies -2{,}4 + 0{,}1k = 0 \\implies 0{,}1k = 2{,}4 \\implies k = 24$.</li>
        </ol>
    `;

    return { html, respuesta };
}
