/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 13
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 5.4.1 (Integración indefinida y cálculo de constante de integración)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Cálculo integral",
    seccion: "Antiderivadas de funciones de potencia",
    titulo: "Trayectoria de pelotas de golf e integración de la tasa de cambio",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Sieun golpea pelotas de golf hacia el aire. Cada vez que golpea una pelota, registra $\\theta$, el ángulo con el que la pelota es lanzada al aire, y $l$, la distancia horizontal, en metros, que recorre la pelota desde el punto de impacto hasta que toca el suelo por primera vez. El siguiente diagrama representa esta información:</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="360" height="170" viewBox="0 0 360 170" style="max-width: 100%; height: auto; font-family: sans-serif;">
                    <!-- Suelo horizontal -->
                    <line x1="30" y1="140" x2="330" y2="140" stroke="#333" stroke-width="2"/>
                    
                    <!-- Trayectoria parabólica 1 (θ = 75°) -->
                    <path d="M 50 140 Q 90 20 150 140" fill="none" stroke="#d93025" stroke-width="1.8"/>
                    <text x="75" y="40" font-size="11" fill="#d93025" font-weight="bold">θ = 75°</text>

                    <!-- Trayectoria parabólica 2 (θ = 60°) -->
                    <path d="M 50 140 Q 130 35 230 140" fill="none" stroke="#1a73e8" stroke-width="1.8"/>
                    <text x="145" y="50" font-size="11" fill="#1a73e8" font-weight="bold">θ = 60°</text>

                    <!-- Trayectoria parabólica 3 (θ = 45°) -->
                    <path d="M 50 140 Q 170 50 310 140" fill="none" stroke="#0f9d58" stroke-width="1.8"/>
                    <text x="210" y="75" font-size="11" fill="#0f9d58" font-weight="bold">θ = 45°</text>

                    <!-- Punto de origen (impacto) -->
                    <circle cx="50" cy="140" r="3.5" fill="#333"/>
                    
                    <!-- Cota de distancia horizontal l -->
                    <line x1="50" y1="155" x2="310" y2="155" stroke="#666" stroke-width="1.2"/>
                    <line x1="50" y1="150" x2="50" y2="160" stroke="#666" stroke-width="1.2"/>
                    <line x1="310" y1="150" x2="310" y2="160" stroke="#666" stroke-width="1.2"/>
                    <text x="180" y="166" font-size="12" font-style="italic" fill="#555">l</text>
                </svg>
            </div>

            <p>Sieun analiza sus resultados y concluye que:</p>
            <p style="text-align: center; margin: 15px 0;">
                $$\\frac{\\text{d}l}{\\text{d}\\theta} = -0{,}2\\theta + 9, \\quad 35^\\circ \\le \\theta \\le 75^\\circ$$
            </p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Determine si la gráfica de $l$ respecto a $\\theta$ es creciente o decreciente en $\\theta = 50^\\circ$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            
            <p>Sieun observa que cuando el ángulo es de $40^\\circ$, la pelota recorre una distancia horizontal de $205{,}5\\text{ m}$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle una expresión para la función $l(\\theta)$.</span>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>
            <tlacuache-renglon n="11" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Evaluamos la derivada en θ = 50: dl/dθ = -0.2(50) + 9 = -10 + 9 = -1. Dado que dl/dθ < 0 (es negativa), la gráfica de l respecto a θ es decreciente en θ = 50°.  (b) Integramos respecto a θ: l(θ) = ∫ (-0.2θ + 9) dθ = -0.1θ^2 + 9θ + c. Usamos la condición l(40) = 205.5: 205.5 = -0.1(40)^2 + 9(40) + c => 205.5 = -0.1(1600) + 360 + c => 205.5 = -160 + 360 + c => 205.5 = 200 + c => c = 5.5. Por lo tanto, l(θ) = -0.1θ^2 + 9θ + 5.5."
    };
}
