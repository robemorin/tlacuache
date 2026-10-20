/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 9
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 3.5.2 (Área de sectores circulares y longitud de arco)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Geometría del círculo",
    seccion: "Área de sectores circulares",
    titulo: "Segmento circular, longitud de arco y área (Césped de jardín)",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Un jardín incluye un pequeño césped. El césped está delimitado por el arco $AB$ de un círculo con centro en $O$ y de $6\\text{ m}$ de radio, de modo tal que $A\\hat{O}B = 135^\\circ$. El borde recto del césped está definido por la cuerda $[AB]$.</p>
            <p>El césped está representado por la región sombreada en la siguiente figura.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 320 250" width="280" height="220" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Centro O en (160, 200), radio = 140 -->
                    <!-- Ángulo 135° simétrico con respecto a la vertical: de 22.5° a 157.5° con respecto a la horizontal, o desde 22.5 a 157.5 -->
                    <!-- A: ángulo 157.5° (x = 160 - 140*cos(22.5°) = 160 - 129.3 = 30.7, y = 200 - 140*sin(22.5°) = 200 - 53.6 = 146.4) -->
                    <!-- B: ángulo 22.5° (x = 160 + 129.3 = 289.3, y = 146.4) -->
                    
                    <!-- Sector sombreado (segmento circular entre cuerda y arco) -->
                    <!-- Camino del segmento circular: cuerda de A a B, luego arco de B a A -->
                    <path d="M 50 110 L 270 110 A 145 145 0 0 0 50 110 Z" fill="#d4edda" stroke="#28a745" stroke-width="1.5" />
                    
                    <!-- Radios OA y OB con líneas punteadas -->
                    <line x1="160" y1="210" x2="50" y2="110" stroke="#333" stroke-width="1.3" stroke-dasharray="3,3" />
                    <line x1="160" y1="210" x2="270" y2="110" stroke="#333" stroke-width="1.3" stroke-dasharray="3,3" />
                    
                    <!-- Arco del ángulo central en O (135°) -->
                    <path d="M 135 187 A 35 35 0 0 1 185 187" fill="none" stroke="#333" stroke-width="1.2" />
                    <text x="160" y="175" font-size="13" text-anchor="middle">135°</text>
                    
                    <!-- Etiqueta de radio 6 en OA -->
                    <text x="95" y="175" font-size="14" font-weight="bold">6</text>
                    
                    <!-- Puntos O, A, B -->
                    <circle cx="160" cy="210" r="3" fill="#000" />
                    <text x="160" y="230" font-size="14" font-weight="bold" text-anchor="middle">O</text>
                    
                    <circle cx="50" cy="110" r="3" fill="#000" />
                    <text x="35" y="105" font-size="14" font-weight="bold">A</text>
                    
                    <circle cx="270" cy="110" r="3" fill="#000" />
                    <text x="280" y="105" font-size="14" font-weight="bold">B</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Se va a hacer un sendero que recorra el lado curvo del césped. Halle la longitud del sendero.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el área del césped.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="13" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Ángulo en radianes: θ = 135° * π / 180° = 3π/4 rad (o 2.356... rad). Longitud del arco s = r * θ = 6 * (3π/4) = 4.5π ≈ 14.137... m ≈ 14.1 m.  (b) Área del césped = Área del sector - Área del triángulo OAB. Área del sector = 0.5 * r^2 * θ = 0.5 * 36 * (3π/4) = 13.5π ≈ 42.4115... m². Área del triángulo = 0.5 * a * b * sin(C) = 0.5 * 6 * 6 * sin(135°) = 18 * (√2 / 2) = 9√2 ≈ 12.7279... m². Área del césped = 13.5π - 9√2 ≈ 29.6835... m² ≈ 29.7 m²."
    };
}
