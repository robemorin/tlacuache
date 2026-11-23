// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 1
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 3.2.5 (Ángulos de elevación y depresión) y 1.1.1 (Notación científica)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulo de elevación y distancia a un barco desde un acantilado",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Kacheena está de pie en el punto $K$, que es la parte superior de un acantilado vertical de $218\\text{ m}$ de altura. La base del acantilado se encuentra en el punto $B$. Hay un barco situado en el punto $S$, a $1200\\text{ m}$ de Kacheena.</p>
            <p>Toda esta información se muestra en la siguiente figura.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="420" height="230" viewBox="0 0 420 230" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Acantilado vertical KB -->
                    <line x1="80" y1="40" x2="80" y2="180" stroke="#000" stroke-width="1.8"/>
                    
                    <!-- Nivel del mar horizontal BS -->
                    <line x1="80" y1="180" x2="350" y2="180" stroke="#000" stroke-width="1.8"/>
                    
                    <!-- Línea de visión KS (hipotenusa) -->
                    <line x1="80" y1="40" x2="350" y2="180" stroke="#000" stroke-width="1.8"/>
                    
                    <!-- Símbolo de ángulo recto en B -->
                    <polyline points="80,165 95,165 95,180" fill="none" stroke="#000" stroke-width="1.2"/>
                    
                    <!-- Agua dibujada esquemáticamente con líneas tenues -->
                    <line x1="60" y1="180" x2="380" y2="180" stroke="#666" stroke-width="1" stroke-dasharray="8,4"/>
                    
                    <!-- Puntos -->
                    <circle cx="80" cy="40" r="3" fill="#000"/>
                    <text x="75" y="30" font-size="16" font-weight="bold" font-style="italic">K</text>
                    
                    <circle cx="80" cy="180" r="3" fill="#000"/>
                    <text x="65" y="195" font-size="16" font-weight="bold" font-style="italic">B</text>
                    
                    <circle cx="350" cy="180" r="3" fill="#000"/>
                    <text x="355" y="195" font-size="16" font-weight="bold" font-style="italic">S</text>
                    
                    <!-- Etiquetas numéricas -->
                    <text x="50" y="115" font-size="15">218</text>
                    <text x="215" y="100" font-size="15">1200</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el ángulo de elevación con el que se ve a Kacheena desde el barco.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la distancia horizontal que hay desde la base del acantilado hasta el barco.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la respuesta que ha dado en el apartado (b) en la forma $a \\times 10^k$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <div style="text-align: right; font-size: 0.85em; font-style: italic; color: #555; margin-top: 5px;">(Esta pregunta continúa en la página siguiente)</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <tlacuache-renglon n="24" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$\\operatorname{sen}(\\widehat{BSK}) = \\dfrac{218}{1200} \\implies \\widehat{BSK} \\approx 10{,}5^\\circ$ (o $0{,}183\\text{ rad}$).</li>
            <li>$SB = \\sqrt{1200^2 - 218^2} = \\sqrt{1392476} \\approx 1180\\text{ m}$ ($1180{,}03\\dots$).</li>
            <li>$1{,}18 \\times 10^3$.</li>
        </ol>
    `;

    return { html, respuesta };
}
