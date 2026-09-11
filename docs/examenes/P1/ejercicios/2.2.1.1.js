/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 4
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 2.2.1 (Ecuaciones de la recta)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos lineales",
    seccion: "Ecuaciones de la recta",
    titulo: "Diseño de una cometa: pendientes y ecuaciones de rectas",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Dilara está diseñando una cometa ($ABCD$) en unos ejes de coordenadas en los que una unidad representa $10\\text{ cm}$.</p>
            <p>Las coordenadas de $A$, $B$ y $C$ son $(2 , 0)$, $(0 , 4)$ y $(4 , 6)$, respectivamente. El punto $D$ está en el eje $x$. $[AC]$ es perpendicular a $[BD]$. Toda esta información se muestra en la siguiente figura.</p>

            <p style="text-align: right; font-size: 0.85em; margin: 0 10% 4px 0;"><em>la figura no está dibujada a escala</em></p>
            <div style="display: flex; justify-content: center; margin: 10px 0 15px 0;">
                <svg viewBox="0 0 380 230" width="360" height="218" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Ejes coordenados -->
                    <line x1="50" y1="180" x2="340" y2="180" stroke="#000" stroke-width="1.2" />
                    <polygon points="340,180 333,177 333,183" fill="#000" />
                    <text x="348" y="184" font-size="16" font-style="italic">$x$</text>

                    <line x1="70" y1="200" x2="70" y2="25" stroke="#000" stroke-width="1.2" />
                    <polygon points="70,25 67,32 73,32" fill="#000" />
                    <text x="70" y="18" font-size="16" font-style="italic" text-anchor="middle">$y$</text>

                    <text x="58" y="195" font-size="14">0</text>

                    <!-- Vértices cometa: escala aproximada: 70 + x*20, 180 - y*22 -->
                    <!-- B: (0, 4) -> (70, 92) -->
                    <!-- A: (2, 0) -> (110, 180) -->
                    <!-- C: (4, 6) -> (150, 48) -->
                    <!-- D: (12, 0) -> (310, 180) -->
                    
                    <!-- Lados del cuadrilátero ABCD -->
                    <polygon points="110,180 70,92 150,48 310,180" fill="none" stroke="#000" stroke-width="1.4" />

                    <!-- Diagonales AC y BD -->
                    <line x1="110" y1="180" x2="150" y2="48" stroke="#000" stroke-width="1.2" />
                    <line x1="70" y1="92" x2="310" y2="180" stroke="#000" stroke-width="1.2" />

                    <!-- Símbolo de ángulo recto en la intersección -->
                    <!-- Intersección: AC pasa por (2,0) m=3: y = 3x - 6. BD: y = -1/3 x + 4.
                         3x - 6 = -1/3 x + 4 => 10/3 x = 10 => x = 3, y = 3.
                         Pixel intersección: (130, 114). Vector AC: (20, -66), Vector BD: (120, 44) -->
                    <path d="M 134,101 L 142,104 L 138,117" fill="none" stroke="#000" stroke-width="1" />

                    <!-- Puntos -->
                    <circle cx="110" cy="180" r="2.5" fill="#000" />
                    <circle cx="70" cy="92" r="2.5" fill="#000" />
                    <circle cx="150" cy="48" r="2.5" fill="#000" />
                    <circle cx="310" cy="180" r="2.5" fill="#000" />

                    <!-- Etiquetas de vértices -->
                    <text x="110" y="198" font-size="15" text-anchor="middle">A</text>
                    <text x="56" y="96" font-size="15">B</text>
                    <text x="154" y="42" font-size="15">C</text>
                    <text x="310" y="198" font-size="15" text-anchor="middle">D</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la pendiente de la recta que pasa por A y C.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la pendiente de la recta que pasa por B y D.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la ecuación de la recta que pasa por B y D. Dé la respuesta en la forma $ax + by + d = 0$, donde $a$, $b$ y $d$ son números enteros.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la coordenada $x$ del punto D.</span>
                    <span class="ib-mark">[1]</span>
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
        respuesta: "(a) m_AC = (6 - 0) / (4 - 2) = 6 / 2 = 3  (b) m_BD = -1 / 3 (ya que [AC] ⊥ [BD])  (c) y - 4 = -1/3 (x - 0) → 3y - 12 = -x → x + 3y - 12 = 0 (o cualquier múltiplo entero equivalente)  (d) En D, y = 0: x + 3(0) - 12 = 0 → x = 12"
    };
}
