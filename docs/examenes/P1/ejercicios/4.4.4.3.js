/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 11
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 4.4.4 (Diagramas de Venn y diagramas de árbol)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Probabilidad",
    seccion: "Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidad y diagrama de árbol: color de ojos y pelo",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>En una determinada ciudad, el $32\\%$ de las personas tienen los ojos azules. Si alguien tiene los ojos azules, la probabilidad de que también tenga el pelo rubio es del $58\\%$. Toda esta información aparece representada en el siguiente diagrama de árbol.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <svg viewBox="0 0 520 220" width="480" height="203" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Rama inicial superior (tiene los ojos azules) -->
                    <line x1="30" y1="110" x2="160" y2="55" stroke="#000" stroke-width="1.3" />
                    <text x="85" y="72" font-size="13" text-anchor="middle">$0{,}32$</text>
                    <text x="165" y="58" font-size="13">tiene los ojos azules</text>

                    <!-- Sub-ramas superiores -->
                    <line x1="285" y1="55" x2="385" y2="25" stroke="#000" stroke-width="1.3" />
                    <text x="330" y="32" font-size="13" text-anchor="middle">$0{,}58$</text>
                    <text x="390" y="29" font-size="13">tiene el pelo rubio</text>

                    <line x1="285" y1="55" x2="385" y2="85" stroke="#000" stroke-width="1.3" />
                    <text x="330" y="80" font-size="13" text-anchor="middle">$a$</text>
                    <text x="390" y="89" font-size="13">no tiene el pelo rubio</text>

                    <!-- Rama inicial inferior (no tiene los ojos azules) -->
                    <line x1="30" y1="110" x2="160" y2="165" stroke="#000" stroke-width="1.3" />
                    <text x="85" y="152" font-size="13" text-anchor="middle">$0{,}68$</text>
                    <text x="165" y="168" font-size="13">no tiene los ojos azules</text>

                    <!-- Sub-ramas inferiores -->
                    <line x1="295" y1="165" x2="385" y2="135" stroke="#000" stroke-width="1.3" />
                    <text x="338" y="142" font-size="13" text-anchor="middle">$b$</text>
                    <text x="390" y="139" font-size="13">tiene el pelo rubio</text>

                    <line x1="295" y1="165" x2="385" y2="195" stroke="#000" stroke-width="1.3" />
                    <text x="338" y="190" font-size="13" text-anchor="middle">$c$</text>
                    <text x="390" y="199" font-size="13">no tiene el pelo rubio</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el valor de $a$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle una expresión, en función de $b$, que dé la probabilidad de que una persona no tenga los ojos azules y tenga el pelo rubio.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>Se sabe que, en esta ciudad, el $41\\%$ de las personas tienen el pelo rubio.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Calcule el valor de:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">$b$</span>
                        </li>
                        <li>
                            <span class="ib-texto">$c$</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <div>Continua a la siguiente hoja...</div>
        </div>

        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <tlacuache-renglon n="28" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) a = 1 - 0.58 = 0.42  (b) P(Ojos azules' ∩ Pelo rubio) = 0.68 · b  (c)(i) Por la regla de la probabilidad total: P(Pelo rubio) = 0.32 · 0.58 + 0.68 · b = 0.41 → 0.1856 + 0.68b = 0.41 → 0.68b = 0.2244 → b = 0.33  (ii) c = 1 - b = 1 - 0.33 = 0.67"
    };
}
