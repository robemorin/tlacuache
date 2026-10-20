/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 1
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 4.4.4 (Diagramas de Venn y diagramas de árbol)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Probabilidad",
    seccion: "Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidad condicional, diagramas de árbol y Venn (Pruebas médicas)",
    tipo: 1,
    puntos: 19
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 19]</p>
            <p>Un centro médico está haciendo pruebas a los pacientes para ver si padecen una determinada enfermedad. Esta enfermedad afecta al $5\\%$ de la población.</p>
            <p>Deciden hacerles la prueba a todos los pacientes que acuden al centro un día concreto.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Indique el método de muestreo que se está utilizando.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>Está previsto que si un paciente tiene la enfermedad dé “positivo” en la prueba y que si el paciente no tiene la enfermedad dé “negativo” en la prueba.</p>
            <p>Sin embargo, las pruebas no son perfectas: solo el $99\\%$ de las personas que tienen la enfermedad dan positivo en la prueba. Además, un $2\\%$ de las personas que no tienen la enfermedad dan positivo en la prueba.</p>
            <p>El siguiente diagrama de árbol muestra algunos de estos datos.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg viewBox="0 0 500 200" width="450" height="180" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Rama inicial hacia arriba (Tienen enfermedad) -->
                    <line x1="40" y1="100" x2="160" y2="50" stroke="#333" stroke-width="1.5" />
                    <text x="80" y="65" font-size="13" font-weight="bold">5 %</text>
                    <text x="170" y="55" font-size="13">tienen la enfermedad</text>
                    
                    <!-- Sub-ramas para Tienen enfermedad -->
                    <line x1="280" y1="50" x2="380" y2="25" stroke="#333" stroke-width="1.5" />
                    <text x="315" y="30" font-size="13" font-weight="bold">99 %</text>
                    <text x="390" y="30" font-size="13">dan positivo</text>
                    
                    <line x1="280" y1="50" x2="380" y2="75" stroke="#333" stroke-width="1.5" />
                    <text x="325" y="75" font-size="14" font-weight="bold" font-style="italic">b</text>
                    <text x="390" y="80" font-size="13">dan negativo</text>

                    <!-- Rama inicial hacia abajo (No tienen enfermedad) -->
                    <line x1="40" y1="100" x2="160" y2="150" stroke="#333" stroke-width="1.5" />
                    <text x="95" y="140" font-size="14" font-weight="bold" font-style="italic">a</text>
                    <text x="170" y="155" font-size="13">no tienen la enfermedad</text>

                    <!-- Sub-ramas para No tienen enfermedad -->
                    <line x1="300" y1="150" x2="380" y2="125" stroke="#333" stroke-width="1.5" />
                    <text x="335" y="130" font-size="14" font-weight="bold" font-style="italic">c</text>
                    <text x="390" y="130" font-size="13">dan positivo</text>

                    <line x1="300" y1="150" x2="380" y2="175" stroke="#333" stroke-width="1.5" />
                    <text x="335" y="180" font-size="14" font-weight="bold" font-style="italic">d</text>
                    <text x="390" y="180" font-size="13">dan negativo</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Escriba el valor de:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">$a$</span></li>
                        <li><span class="ib-texto">$b$</span></li>
                        <li><span class="ib-texto">$c$</span></li>
                        <li><span class="ib-texto">$d$</span></li>
                    </ol>
                    <span class="ib-mark">[4]</span>
                </li>
                <li>
                    <span class="ib-texto">Utilice el diagrama de árbol para hallar la probabilidad de que un paciente elegido al azar:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">No tenga la enfermedad y dé positivo en la prueba.</span></li>
                        <li><span class="ib-texto">Dé negativo en la prueba.</span></li>
                        <li><span class="ib-texto">Tenga la enfermedad, sabiendo que ha dado negativo en la prueba.</span></li>
                    </ol>
                    <span class="ib-mark">[8]</span>
                </li>
                <li>
                    <span class="ib-texto">En el centro médico observan que el número real de resultados positivos en su muestra es distinto del que predice el diagrama de árbol. Explique por qué podría estar sucediendo esto.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>El personal del centro analizó la atención médica que recibió cada uno de los pacientes que acudieron al centro un día concreto elegido al azar. Todos los pacientes recibieron al menos uno de los siguientes servicios: les hicieron pruebas médicas ($M$), les atendió un enfermero ($N$) o les atendió un médico ($D$). Se halló que:</p>
            <ul>
                <li>A 78 les hicieron pruebas médicas.</li>
                <li>A 45 les atendió un enfermero.</li>
                <li>A 30 les atendió un médico.</li>
                <li>A 9 les hicieron pruebas médicas y les atendieron un médico y un enfermero.</li>
                <li>A 18 les hicieron pruebas médicas y les atendió un médico, pero no les atendió ningún enfermero.</li>
                <li>A 11 pacientes les atendió un enfermero y les hicieron pruebas médicas, pero no les atendió ningún médico.</li>
                <li>A 2 pacientes les atendió un médico sin que les atendiera un enfermero y sin que les hicieran pruebas médicas.</li>
            </ul>

            <ol class="ib-lista" type="a" start="5">
                <li>
                    <span class="ib-texto">Dibuje con precisión un diagrama de Venn que represente esta información, colocando en él todos los datos pertinentes.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el número total de pacientes que acudieron ese día al centro médico.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Muestreo por conveniencia (o de oportunidad). (b)(i) a = 95% = 0.95 (ii) b = 1% = 0.01 (iii) c = 2% = 0.02 (iv) d = 98% = 0.98. (c)(i) P(E' ∩ +) = 0.95 * 0.02 = 0.019 (1.9%). (c)(ii) P(-) = P(E ∩ -) + P(E' ∩ -) = 0.05 * 0.01 + 0.95 * 0.98 = 0.0005 + 0.931 = 0.9315 (93.15%). (c)(iii) P(E | -) = P(E ∩ -) / P(-) = 0.0005 / 0.9315 ≈ 0.0005368... ≈ 0.000537 (3 c.s.). (d) La muestra de pacientes que acude al centro médico no es representativa de la población general (las personas que acuden al centro tienen más probabilidades de estar enfermas que la población general del 5%). (e) Diagrama de Venn de 3 conjuntos M, N, D: Centro M ∩ N ∩ D = 9; M ∩ D solo = 18; M ∩ N solo = 11; D solo = 2. Como D total = 30 => N ∩ D solo = 30 - (9 + 18 + 2) = 1; M solo = 78 - (18 + 9 + 11) = 40; N solo = 45 - (11 + 9 + 1) = 24. Fuera = 0. (f) Total = 40 + 24 + 2 + 11 + 18 + 1 + 9 = 105 pacientes."
    };
}
