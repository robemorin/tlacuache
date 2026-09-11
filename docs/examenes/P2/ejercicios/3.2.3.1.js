/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 2
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 3.2.3 (Reglas del seno, coseno y área de triángulos)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Trigonometría",
    seccion: "Regla del coseno",
    titulo: "Trigonometría no rectangular, leyes del seno, coseno y áreas (Terreno agrícola y autopista)",
    tipo: 1,
    puntos: 15
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 15]</p>
            <p>Un agricultor posee un terreno con la forma de un triángulo $ABC$ tal que $AB = 650\\text{ m}$, $AC = 1005\\text{ m}$ y $BC = 1225\\text{ m}$.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 350 170" width="320" height="155" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Triángulo ABC con proporciones exactas del examen oficial -->
                    <polygon points="35,135 315,135 260,30" fill="#fdfdfd" stroke="#000" stroke-width="1.6" />
                    
                    <!-- Vértices -->
                    <text x="20" y="140" font-size="14" font-weight="bold">C</text>
                    <text x="325" y="140" font-size="14" font-weight="bold">B</text>
                    <text x="260" y="20" font-size="14" font-weight="bold" text-anchor="middle">A</text>
                    
                    <!-- Medidas -->
                    <text x="135" y="75" font-size="13">1005</text>
                    <text x="295" y="80" font-size="13">650</text>
                    <text x="175" y="152" font-size="13" text-anchor="middle">1225</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el tamaño de $A\\hat{C}B$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <p>El ayuntamiento del pueblo tiene previsto construir una autopista que cruzará los bordes del terreno en los puntos $D$ y $E$, donde $DC = 210\\text{ m}$ y $C\\hat{E}D = 100^\\circ$, tal y como se muestra en la siguiente figura.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 370 180" width="340" height="165" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Triángulo ABC idéntico al examen -->
                    <polygon points="35,140 315,140 260,35" fill="#fdfdfd" stroke="#000" stroke-width="1.6" />
                    
                    <!-- Recta de la autopista: pasa colinealmente por E(125, 140), D(139, 92) y F(147, 65) -->
                    <!-- Prolongación hacia abajo hasta y=160 y hacia arriba hasta y=45 -->
                    <line x1="119" y1="160" x2="153" y2="45" stroke="#0066cc" stroke-width="2" stroke-dasharray="5,3" />
                    
                    <!-- Línea recta AF que cierra el triángulo ADF -->
                    <line x1="260" y1="35" x2="147" y2="65" stroke="#000" stroke-width="1.5" />
                    
                    <!-- Vértices del triángulo principal -->
                    <text x="20" y="145" font-size="14" font-weight="bold">C</text>
                    <text x="325" y="145" font-size="14" font-weight="bold">B</text>
                    <text x="265" y="30" font-size="14" font-weight="bold">A</text>
                    
                    <!-- Punto E en BC -->
                    <circle cx="125" cy="140" r="3.5" fill="#000" />
                    <text x="122" y="158" font-size="13" font-weight="bold">E</text>
                    <!-- Arco de 100° en E -->
                    <text x="96" y="132" font-size="11">100°</text>
                    
                    <!-- Punto D en AC (DC = 210) -->
                    <circle cx="139" cy="92" r="3.5" fill="#000" />
                    <text x="148" y="96" font-size="13" font-weight="bold">D</text>
                    <text x="75" y="120" font-size="12">210</text>
                    
                    <!-- Punto F colineal en la autopista -->
                    <circle cx="147" cy="65" r="3.5" fill="#000" />
                    <text x="135" y="60" font-size="13" font-weight="bold">F</text>
                    
                    <text x="295" y="85" font-size="13">650</text>
                    <text x="156" y="48" font-size="12" font-style="italic" fill="#0066cc">autopista</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle $DE$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <p>El ayuntamiento quiere construir allí un aparcamiento. Le piden al agricultor que les ceda la parte del terreno representada por el triángulo $DCE$. A cambio, el agricultor recibiría un triángulo de igual área $ADF$, donde $F$ está en la misma recta que $D$ y que $E$, tal y como se muestra en la figura anterior.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Halle el área del triángulo $DCE$.</span>
                    <span class="ib-mark">[5]</span>
                </li>
                <li>
                    <span class="ib-texto">Estime $DF$. Puede suponer que la anchura de la autopista es igual a cero.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Regla del coseno en triángulo ABC: cos(C) = (1005^2 + 1225^2 - 650^2) / (2 * 1005 * 1225) = (1010025 + 1500625 - 422500) / (2462250) = 2088150 / 2462250 ≈ 0.848066... => Ĉ = arccos(0.848066) ≈ 32.000...° ≈ 32.0° (o 0.559 rad). (b) En triángulo CDE: ángulo C = 32.0°, ángulo E = 100°, luego ángulo CDE = 180° - (100° + 32.0°) = 48.0°. Por regla del seno: DE / sin(32.0°) = 210 / sin(100°) => DE = 210 * sin(32.0°) / sin(100°) ≈ 113.00... m ≈ 113 m. (c) Área(DCE) = 0.5 * CD * CE * sin(32.0°). Primero CE por regla del seno: CE / sin(48.0°) = 210 / sin(100°) => CE = 210 * sin(48.0°) / sin(100°) ≈ 158.48... m. Área(DCE) = 0.5 * 210 * 158.48... * sin(32.0°) ≈ 8818.5... m² ≈ 8820 m² (o 8810 m² según redondeos intermedios). (d) Área(ADF) = Área(DCE) = 8818.5 m². AD = AC - CD = 1005 - 210 = 795 m. Ángulo ADF es adyacente sobre la línea recta a CDE: ángulo CDE = 48.0° => ángulo ADF = 180° - 48.0° = 132.0°. Área(ADF) = 0.5 * AD * DF * sin(132.0°) => 8818.5 = 0.5 * 795 * DF * sin(132.0°) => 8818.5 = 397.5 * 0.74314... * DF => DF ≈ 8818.5 / 295.4 ≈ 29.85... m ≈ 29.9 m."
    };
}
