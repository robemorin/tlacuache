// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 2
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 3.1.2 (Geometría en 3D y distancia entre puntos en el espacio) y 3.2.1 (Razones trigonométricas)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Poste vertical y cable de fijación en coordenadas tridimensionales",
    tipo: 1,
    puntos: 4
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 4]</p>
            <p>Un poste vertical se sostiene sobre un suelo horizontal. La base del poste se toma como el origen, $O$, de un sistema de coordenadas en el cual el extremo superior, $F$, del poste tiene coordenadas $(0, 0, 5.8)$. Todas las unidades están en metros.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="380" height="240" viewBox="0 0 380 240" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Plano horizontal (suelo) en perspectiva -->
                    <polygon points="60.190 200.230 350.190 210.150" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
                    
                    <!-- Poste vertical OF -->
                    <line x1="210" y1="170" x2="210" y2="40" stroke="#000" stroke-width="2.5"/>
                    <text x="218" y="105" font-size="13">Poste</text>
                    
                    <!-- Base O -->
                    <circle cx="210" cy="170" r="3" fill="#000"/>
                    <text x="220" y="175" font-size="14" font-weight="bold" font-style="italic">O</text>
                    
                    <!-- Tope F(0, 0, 5.8) -->
                    <circle cx="210" cy="40" r="3" fill="#000"/>
                    <text x="140" y="35" font-size="14" font-weight="bold">$F(0, 0, 5.8)$</text>
                    
                    <!-- Punto en el suelo A(3.2, 4.5, 0) -->
                    <circle cx="120" cy="195" r="3" fill="#000"/>
                    <text x="25" y="215" font-size="14" font-weight="bold">$A(3.2 , 4.5 , 0)$</text>
                    <text x="290" y="180" font-size="13" color="#666">Suelo</text>

                    <!-- Línea OA en el suelo -->
                    <line x1="210" y1="170" x2="120" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4.3"/>

                    <!-- Cable FA -->
                    <line x1="210" y1="40" x2="120" y2="195" stroke="#000" stroke-width="1.8"/>

                    <!-- Ángulo recto en O entre poste y línea OA -->
                    <polyline points="202.168 200.160 208.162" fill="none" stroke="#000" stroke-width="1"/>
                </svg>
            </div>

            <p>El poste se sujeta firmemente mediante cables fijados en $F$.</p>
            <p>Uno de los cables está fijado al suelo en el punto $A$, cuyas coordenadas son $(3.2 , 4.5 , 0)$. El cable describe una línea recta desde $A$ hasta $F$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la longitud del cable que conecta $A$ con $F$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle $F\\widehat{A}O$, el ángulo que forma el cable con el suelo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$AF = \\sqrt{(3.2 - 0)^2 + (4.5 - 0)^2 + (0 - 5.8)^2} = \\sqrt{3.2^2 + 4.5^2 + 5.8^2} = \\sqrt{10.24 + 20.25 + 33.64} = \\sqrt{64.13} \\approx 8.01\\text{ m}$ ($8.00812\\dots$).</li>
            <li>En el triángulo rectángulo $AOF$, la altura opuesta es $OF = 5.8\\text{ m}$ y la hipotenusa es $AF \\approx 8.00812\\text{ m}$:
            <br>$\\operatorname{sen}(F\\widehat{A}O) = \\dfrac{5.8}{8.00812\\dots} \\implies F\\widehat{A}O = \\operatorname{arcsen}\\left(\\dfrac{5.8}{8.00812\\dots}\\right) \\approx 46.4^\\circ$ ($46.4077\\dots^\\circ$).
            <br><em>(O utilizando $\\tan(F\\widehat{A}O) = \\dfrac{5.8}{\\sqrt{3.2^2 + 4.5^2}} = \\dfrac{5.8}{5.52177\\dots} \\approx 46.4^\\circ$).</em></li>
        </ol>
    `;

    return { html, respuesta };
}
