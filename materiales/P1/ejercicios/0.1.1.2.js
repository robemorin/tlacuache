/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 2
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 3.3.1 (Punto medio y distancia entre dos puntos en 3D)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen Mayo 2021 P1",
    seccion: "Revisión",
    titulo: "Pregunta 2: Distancia y punto medio en 3D (Vía férrea)",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Una vía férrea inclinada asciende en línea recta por la ladera de una colina empinada, tal y como se muestra en la figura.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 400 230" width="340" height="195" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Ejes coordenados -->
                    <defs>
                        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#333" />
                        </marker>
                    </defs>
                    
                    <!-- Eje Z vertical -->
                    <line x1="70" y1="200" x2="70" y2="25" stroke="#333" stroke-width="1.5" marker-end="url(#arrow)" />
                    <text x="65" y="18" font-size="14" font-style="italic">z</text>
                    
                    <!-- Eje Y horizontal/derecha -->
                    <line x1="70" y1="200" x2="350" y2="200" stroke="#333" stroke-width="1.5" marker-end="url(#arrow)" />
                    <text x="355" y="205" font-size="14" font-style="italic">y</text>
                    
                    <!-- Eje X hacia el frente/diagonal izquierda -->
                    <line x1="70" y1="200" x2="20" y2="225" stroke="#333" stroke-width="1.5" marker-end="url(#arrow)" />
                    <text x="10" y="228" font-size="14" font-style="italic">x</text>
                    
                    <!-- Colina / Terreno -->
                    <path d="M 70 200 C 130 195, 180 140, 220 50 L 70 50 Z" fill="#f2f2f2" opacity="0.6" />
                    
                    <!-- Línea de la vía férrea AB -->
                    <line x1="280" y1="190" x2="160" y2="55" stroke="#000" stroke-width="2.2" />
                    
                    <!-- Puntos A y B -->
                    <circle cx="280" cy="190" r="4" fill="#000" />
                    <text x="290" y="195" font-size="13" font-weight="bold">A (140, 15, 0)</text>
                    
                    <circle cx="160" cy="55" r="4" fill="#000" />
                    <text x="170" y="55" font-size="13" font-weight="bold">B (20, 5, 250)</text>
                </svg>
            </div>

            <p>La ubicación de las estaciones que hay en la vía férrea se puede describir mediante coordenadas referidas a los ejes $x$, $y$, y $z$, donde los ejes $x$ e $y$ están contenidos en el plano horizontal y el eje $z$ es vertical.</p>
            <p>La estación A, a nivel del suelo, tiene por coordenadas $(140, 15, 0)$ y la estación B, situada cerca de la cima de la colina, tiene por coordenadas $(20, 5, 250)$. Todas las coordenadas vienen dadas en metros.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la distancia que hay entre las estaciones A y B.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            
            <p>Se va a construir la estación M a medio camino entre las estaciones A y B.</p>
            
            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle las coordenadas de la estación M.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba a qué altura (en metros) sobre el nivel del suelo está la estación M.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) d = sqrt((20-140)^2 + (5-15)^2 + (250-0)^2) = sqrt(14400 + 100 + 62500) = sqrt(77000) ≈ 277 m (277.488... m)  (b) M = ((140+20)/2, (15+5)/2, (0+250)/2) = (80, 10, 125)  (c) 125 m"
    };
}
