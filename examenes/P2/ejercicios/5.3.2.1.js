/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 5
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 5.3.2 (Optimización con cálculo diferencial / Prisma hexagonal)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Optimización",
    seccion: "Problemas de optimización en contexto",
    titulo: "Optimización de volumen de prisma hexagonal y derivadas (Caja de bombones)",
    tipo: 1,
    puntos: 16
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 16]</p>
            <p>Una caja de bombones hueca se fabrica con la forma de un prisma recto de base hexagonal regular. La altura del prisma es $h\\text{ cm}$, y la parte superior y la base del prisma tienen lados de $x\\text{ cm}$ de longitud.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 300 320" width="240" height="256" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Prisma hexagonal regular vertical idéntico a la figura original del IB -->
                    <!-- Coordenadas base superior:
                         P1=(30, 85), P2=(55, 30), P3=(150, 15), P4=(218, 55), P5=(193, 110), P6=(100, 124)
                         Altura h = 180px
                         Coordenadas base inferior: Y + 180
                         P1_inf=(30, 265), P2_inf=(55, 210), P3_inf=(150, 195), P4_inf=(218, 235), P5_inf=(193, 290), P6_inf=(100, 304)
                    -->
                    
                    <!-- Aristas ocultas (punteadas) de la base inferior -->
                    <line x1="30" y1="265" x2="55" y2="210" stroke="#888" stroke-width="1.2" stroke-dasharray="3,3" />
                    <line x1="55" y1="210" x2="150" y2="195" stroke="#888" stroke-width="1.2" stroke-dasharray="3,3" />
                    <line x1="150" y1="195" x2="218" y2="235" stroke="#888" stroke-width="1.2" stroke-dasharray="3,3" />
                    
                    <!-- Aristas verticales ocultas (punteadas) -->
                    <line x1="55" y1="30" x2="55" y2="210" stroke="#888" stroke-width="1.2" stroke-dasharray="3,3" />
                    <line x1="150" y1="15" x2="150" y2="195" stroke="#888" stroke-width="1.2" stroke-dasharray="3,3" />
                    
                    <!-- Aristas verticales visibles -->
                    <line x1="30" y1="85" x2="30" y2="265" stroke="#000" stroke-width="1.6" />
                    <line x1="100" y1="124" x2="100" y2="304" stroke="#000" stroke-width="1.6" />
                    <line x1="193" y1="110" x2="193" y2="290" stroke="#000" stroke-width="1.6" />
                    <line x1="218" y1="55" x2="218" y2="235" stroke="#000" stroke-width="1.6" />
                    
                    <!-- Base inferior bordes visibles -->
                    <line x1="30" y1="265" x2="100" y2="304" stroke="#000" stroke-width="1.6" />
                    <line x1="100" y1="304" x2="193" y2="290" stroke="#000" stroke-width="1.6" />
                    <line x1="193" y1="290" x2="218" y2="235" stroke="#000" stroke-width="1.6" />
                    
                    <!-- Base superior completa (visible) -->
                    <polygon points="30,85 55,30 150,15 218,55 193,110 100,124" fill="#f8f9fa" stroke="#000" stroke-width="1.6" />
                    
                    <!-- Cotas y etiquetas: x en un lado superior, x en la base inferior, h en la altura vertical -->
                    <!-- Lado x en la base superior (entre 100,124 y 193,110) -->
                    <text x="145" y="130" font-size="15" font-style="italic" font-weight="bold">x</text>
                    <!-- Lado x en la arista de la base inferior -->
                    <text x="145" y="312" font-size="15" font-style="italic" font-weight="bold">x</text>
                    
                    <!-- Acotación de altura h a la izquierda -->
                    <line x1="15" y1="85" x2="15" y2="265" stroke="#444" stroke-width="1" />
                    <polyline points="10,92 15,85 20,92" fill="none" stroke="#444" stroke-width="1" />
                    <polyline points="10,258 15,265 20,258" fill="none" stroke="#444" stroke-width="1" />
                    <text x="2" y="180" font-size="15" font-style="italic" font-weight="bold">h</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Sabiendo que $\\mathrm{sen}\\,60^\\circ = \\dfrac{\\sqrt{3}}{2}$, muestre que el área de la base de la caja es igual a $\\dfrac{3\\sqrt{3}}{2}\\,x^2$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Sabiendo que el área total de la superficie externa de la caja es igual a $1200\\text{ cm}^2$, muestre que el volumen de la caja se puede expresar así: $V = 300\\sqrt{3}\\,x - \\dfrac{9}{4}\\,x^3$ para $0 \\leq x \\leq 16$.</span>
                    <span class="ib-mark">[5]</span>
                </li>
                <li>
                    <span class="ib-texto">Dibuje aproximadamente el gráfico de $V = 300\\sqrt{3}\\,x - \\dfrac{9}{4}\\,x^3$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle una expresión para $\\dfrac{\\mathrm{d}V}{\\mathrm{d}x}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor de $x$ que maximiza el volumen de la caja.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">A partir de lo anterior o de cualquier otro modo, halle el máximo volumen posible de la caja.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>La caja va a contener bombones esféricos. El responsable de producción supone que puede calcular el número exacto de bombones que hay en cada caja dividiendo el volumen de la caja entre el volumen de un bombón y redondeando el resultado a la baja, al entero inferior más próximo.</p>

            <ol class="ib-lista" type="a" start="7">
                <li>
                    <span class="ib-texto">Explique por qué no tiene razón el responsable de producción.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) El hexágono regular se divide en 6 triángulos equiláteros de lado x con ángulo de 60°. Área base = 6 * [0.5 * x * x * sin(60°)] = 3 * x^2 * (√3 / 2) = (3√3 / 2) x^2. (b) Área total = 2 * (Área base) + 6 * (x * h) = 3√3 x^2 + 6xh = 1200 => 6xh = 1200 - 3√3 x^2 => h = (1200 - 3√3 x^2) / (6x) = 200/x - (√3/2) x. Volumen V = (Área base) * h = [(3√3 / 2) x^2] * [200/x - (√3/2) x] = 300√3 x - (9/4) x^3. (c) Gráfico en el dominio [0, 16] que parte del origen (0,0), alcanza un máximo local suave y decrece. (d) dV/dx = 300√3 - (27/4) x^2. (e) Para el máximo: dV/dx = 0 => (27/4) x^2 = 300√3 => x^2 = (1200√3) / 27 = (400√3) / 9 ≈ 76.980... => x = √(400√3 / 9) = (20 / 3) 3^(1/4) ≈ 8.7738... cm ≈ 8.77 cm. (f) Volumen máximo: V(8.7738) = 300√3(8.7738) - 2.25(8.7738)^3 ≈ 4559.0... - 1519.6... ≈ 3039.37... cm³ ≈ 3040 cm³ (o 3039 cm³). (g) Porque las esferas no empaquetan de forma perfecta llenando el 100% del espacio; queda espacio vacío intersticial inevitable entre los bombones y las paredes."
    };
}
