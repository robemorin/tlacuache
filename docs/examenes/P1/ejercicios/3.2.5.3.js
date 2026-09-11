/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 4
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 3.2.5 (Ángulos de elevación y depresión)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Trigonometría",
    seccion: "Ángulos de elevación y depresión",
    titulo: "Ángulos de elevación, depresión y velocidad (Helicóptero y nadadora)",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>La siguiente figura muestra un helicóptero suspendido en el punto $H$, a una altura vertical de $380\\text{ m}$ sobre un lago. El punto $A$ es el punto de la superficie del lago que se encuentra justo debajo del helicóptero.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 460 210" width="380" height="175" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Nivel del agua / Superficie del lago -->
                    <line x1="20" y1="170" x2="440" y2="170" stroke="#006699" stroke-width="2" />
                    
                    <!-- Línea vertical HA -->
                    <line x1="60" y1="40" x2="60" y2="170" stroke="#333" stroke-width="1.5" stroke-dasharray="3,3" />
                    
                    <!-- Ángulo recto en A -->
                    <rect x="60" y="158" width="12" height="12" fill="none" stroke="#333" stroke-width="1.2" />
                    
                    <!-- Líneas visuales HB y HC -->
                    <line x1="60" y1="40" x2="220" y2="170" stroke="#333" stroke-width="1.5" />
                    <line x1="60" y1="40" x2="380" y2="170" stroke="#333" stroke-width="1.5" />
                    
                    <!-- Arcos de ángulos -->
                    <!-- Ángulo en B (40°) -->
                    <path d="M 195 170 A 25 25 0 0 1 206 158" fill="none" stroke="#333" stroke-width="1.2" />
                    <text x="180" y="163" font-size="13">40°</text>
                    
                    <!-- Ángulo en C (25°) -->
                    <path d="M 350 170 A 30 30 0 0 1 364 162" fill="none" stroke="#333" stroke-width="1.2" />
                    <text x="330" y="165" font-size="13">25°</text>
                    
                    <!-- Puntos y etiquetas -->
                    <!-- Helicóptero H -->
                    <circle cx="60" cy="40" r="3.5" fill="#000" />
                    <text x="50" y="30" font-size="14" font-weight="bold">H</text>
                    <text x="70" y="35" font-size="12" font-style="italic" fill="#555">helicóptero</text>
                    
                    <!-- Altura 380 -->
                    <text x="25" y="110" font-size="14" font-weight="bold">380</text>
                    
                    <!-- Punto A -->
                    <circle cx="60" cy="170" r="3" fill="#000" />
                    <text x="55" y="190" font-size="14" font-weight="bold">A</text>
                    
                    <!-- Punto B -->
                    <circle cx="220" cy="170" r="3" fill="#000" />
                    <text x="216" y="190" font-size="14" font-weight="bold">B</text>
                    
                    <!-- Punto C y Minta -->
                    <circle cx="380" cy="170" r="3" fill="#000" />
                    <text x="376" y="190" font-size="14" font-weight="bold">C</text>
                    <text x="365" y="205" font-size="12" font-style="italic" fill="#555">Minta</text>
                </svg>
            </div>

            <p>Minta está nadando a velocidad constante hacia el punto $A$. Minta ve el helicóptero desde el punto $C$ cuando mira hacia arriba con un ángulo de $25^\\circ$. Al cabo de $15$ minutos, Minta se encuentra en el punto $B$ y ve el mismo helicóptero con un ángulo de $40^\\circ$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el valor del ángulo de depresión desde $H$ a $C$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la distancia que hay entre $A$ y $C$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la distancia que hay entre $B$ y $C$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la velocidad de Minta (en metros por hora).</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
                    <div>Continua la la siguiente hoja...</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;"><p><strong>... Continua ${i}.</strong> </p><tlacuache-renglon n="30" color="gray" alto="30"/></div>
    `;

    return {
        html: html,
        respuesta: "(a) Ángulo de depresión = 25°  (b) AC = 380 / tan(25°) ≈ 814.91... m ≈ 815 m  (c) AB = 380 / tan(40°) ≈ 452.87... m; BC = AC - AB = 814.91... - 452.87... ≈ 362.03... m ≈ 362 m  (d) Tiempo = 15 min = 0.25 h; Velocidad = 362.03... / 0.25 ≈ 1448.14... m/h ≈ 1450 m/h (o 1448 m/h)"
    };
}
