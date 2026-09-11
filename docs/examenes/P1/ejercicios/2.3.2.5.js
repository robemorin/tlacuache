/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 12
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 2.3.2 (Modelos cuadráticos: vértice, eje de simetría y raíces)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos cuadráticos",
    seccion: "Eje de simetría y vértice",
    titulo: "Modelo cuadrático a partir del vértice y cortes con eje x",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Considere la función $f(x) = ax^2 + bx + c$. En la siguiente figura se muestra el gráfico de $y = f(x)$. El vértice del gráfico tiene por coordenadas $(0{,}5 \\;; -12{,}5)$. El gráfico corta al eje $x$ en dos puntos, $(-2, 0)$ y $(p, 0)$.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 340 260" width="280" height="215" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <defs>
                        <marker id="arr12" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#333" />
                        </marker>
                    </defs>
                    
                    <!-- Ejes -->
                    <!-- Eje Y en x=140 -->
                    <line x1="140" y1="240" x2="140" y2="20" stroke="#333" stroke-width="1.5" marker-end="url(#arr12)" />
                    <text x="145" y="25" font-size="14" font-style="italic">y</text>
                    
                    <!-- Eje X en y=90 -->
                    <line x1="20" y1="90" x2="320" y2="90" stroke="#333" stroke-width="1.5" marker-end="url(#arr12)" />
                    <text x="325" y="95" font-size="14" font-style="italic">x</text>
                    
                    <!-- Parábola y = 2*(x - 0.5)^2 - 12.5 -->
                    <!-- Escala: x=0.5 -> x_svg = 140 + 15 = 155. y=-12.5 -> y_svg = 90 + 110 = 200 -->
                    <!-- Vértice en (155, 200) -->
                    <!-- Corte x=-2: x_svg = 140 - 60 = 80, y=90 -->
                    <!-- Corte x=3: x_svg = 140 + 90 = 230, y=90 -->
                    <path d="M 50 20 Q 155 360 260 20" fill="none" stroke="#000" stroke-width="1.8" />
                    
                    <!-- Puntos clave -->
                    <!-- (-2, 0) -->
                    <circle cx="80" cy="90" r="3.5" fill="#000" />
                    <text x="45" y="80" font-size="13">(-2, 0)</text>
                    
                    <!-- (p, 0) -->
                    <circle cx="230" cy="90" r="3.5" fill="#000" />
                    <text x="235" y="80" font-size="13">(p, 0)</text>
                    
                    <!-- Vértice (0.5, -12.5) -->
                    <circle cx="155" cy="200" r="3.5" fill="#000" />
                    <text x="165" y="215" font-size="13">(0,5 ; -12,5)</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor de $p$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor de:
                        <ol type="i" style="margin-top: 5px;">
                            <li>$a$</li>
                            <li>$b$</li>
                            <li>$c$</li>
                        </ol>
                    </span>
                    <span class="ib-mark">[5]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la ecuación del eje de simetría del gráfico.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
                    <div>Continua la la siguiente hoja...</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;"><p><strong>... Continua ${i}.</strong> </p><tlacuache-renglon n="30" color="gray" alto="30"/></div>
    `;

    return {
        html: html,
        respuesta: "(a) Por simetría con el vértice en x = 0.5: ( -2 + p ) / 2 = 0.5 => -2 + p = 1 => p = 3.  (b) Forma canónica: f(x) = a(x - 0.5)^2 - 12.5. Como pasa por (-2, 0): 0 = a(-2 - 0.5)^2 - 12.5 => a(-2.5)^2 = 12.5 => 6.25a = 12.5 => a = 2. Expandiendo: f(x) = 2(x^2 - x + 0.25) - 12.5 = 2x^2 - 2x + 0.5 - 12.5 = 2x^2 - 2x - 12. Por lo tanto: (i) a = 2, (ii) b = -2, (iii) c = -12.  (c) Ecuación del eje de simetría: x = 0.5."
    };
}
