/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 3
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 3.1.1 (Área superficial de cuerpos compuestos)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Geometría y Trigonometría",
    subtema: "Geometría de sólidos (3D)",
    seccion: "Área superficial de cuerpos compuestos",
    titulo: "Área superficial de un hemisferio sólido y cobertura de chocolate",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Un dulce está hecho con la forma de un hemisferio sólido. El radio del hemisferio es de $6\\text{ mm}$.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <svg width="220" height="130" viewBox="0 0 220 130" style="max-width: 100%; height: auto;">
                    <!-- Base circular / elipse -->
                    <ellipse cx="110" cy="90" rx="75" ry="24" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.8"/>
                    <!-- Cúpula hemisférica -->
                    <path d="M 35 90 A 75 75 0 0 1 185 90" fill="#d2e3fc" fill-opacity="0.6" stroke="#1a73e8" stroke-width="1.8"/>
                    <!-- Radio -->
                    <line x1="110" y1="90" x2="185" y2="90" stroke="#d93025" stroke-width="1.8" stroke-dasharray="4 3"/>
                    <circle cx="110" cy="90" r="2.5" fill="#333"/>
                    <text x="145" y="84" font-family="sans-serif" font-size="14" font-style="italic" fill="#d93025" font-weight="bold">6 mm</text>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule el área superficial total de una pieza de dulce.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
            
            <p>Toda la superficie del dulce está cubierta de chocolate. Se sabe que $1\\text{ gramo}$ de chocolate cubre un área de $240\\text{ mm}^2$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Calcule la masa (en gramos) de chocolate necesaria para cubrir una pieza de dulce.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Área de la superficie curva = 2 * π * r^2 = 2 * π * 6^2 = 72π mm^2. Área de la base circular plana = π * r^2 = π * 6^2 = 36π mm^2. Área total = 72π + 36π = 108π ≈ 339 mm^2 (339.292... mm^2).  (b) Masa de chocolate = (Área total) / 240 = (108π) / 240 = 9π / 20 ≈ 1.41 g (1.41371... g)."
    };
}
