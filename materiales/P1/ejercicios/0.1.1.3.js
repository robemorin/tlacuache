/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 3
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 3.1.1 (Área superficial de cuerpos compuestos)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen Mayo 2021 P1",
    seccion: "Revisión",
    titulo: "Pregunta 3: Área superficial de cuerpo compuesto (Caja con tapa semicilíndrica)",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Un recipiente para almacenamiento consta de una caja de $90\\text{ cm}$ de largo, $42\\text{ cm}$ de ancho y $34\\text{ cm}$ de alto, y de una tapa con forma de medio cilindro, tal y como se muestra en la figura. La tapa encaja exactamente en la parte superior de la caja. Se va a pintar toda la superficie exterior de este recipiente para almacenamiento.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #666; font-style: italic; margin-bottom: 5px;">la figura no está dibujada a escala</p>
                <svg viewBox="0 0 380 260" width="320" height="220" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Caja base (paralelepípedo) -->
                    <!-- Cara frontal: ancho 42 (x: 40 a 160, y: 140 a 230) -->
                    <!-- Cara lateral derecha: largo 90 (hacia x: 330, y: 170) -->
                    
                    <!-- Fondo caja -->
                    <!-- Cara inferior (invisible u opcional) -->
                    
                    <!-- Caras visibles de la caja -->
                    <!-- Cara frontal -->
                    <polygon points="50,140 160,165 160,245 50,220" fill="#eaeaea" stroke="#333" stroke-width="1.5" />
                    
                    <!-- Cara lateral derecha -->
                    <polygon points="160,165 330,115 330,195 160,245" fill="#dcdcdc" stroke="#333" stroke-width="1.5" />
                    
                    <!-- Tapa: medio cilindro -->
                    <!-- Semicírculo frontal (diámetro = ancho = 42) sobre la arista (50,140) a (160,165) -->
                    <path d="M 50 140 A 58 55 0 0 1 160 165 Z" fill="#f5f5f5" stroke="#333" stroke-width="1.5" />
                    
                    <!-- Semicírculo trasero sobre la arista trasera (220,90) a (330,115) -->
                    <!-- Superficie curva del semicilindro -->
                    <path d="M 50 140 C 40 70, 150 40, 220 90 L 330 115 C 260 65, 150 95, 160 165 Z" fill="#ededed" stroke="#333" stroke-width="1.5" opacity="0.9" />
                    <path d="M 50 140 A 58 55 0 0 1 160 165" fill="none" stroke="#333" stroke-width="1.5" />
                    <path d="M 220 90 A 58 55 0 0 1 330 115" fill="none" stroke="#333" stroke-dasharray="3,3" stroke-width="1.2" />
                    
                    <!-- Cotas y medidas -->
                    <!-- Altura caja = 34 -->
                    <line x1="38" y1="140" x2="38" y2="220" stroke="#444" stroke-width="1" marker-start="url(#dot)" marker-end="url(#dot)" />
                    <text x="18" y="185" font-size="14" font-weight="bold">34</text>
                    
                    <!-- Ancho frontal = 42 -->
                    <line x1="45" y1="235" x2="155" y2="260" stroke="#444" stroke-width="1" />
                    <text x="95" y="260" font-size="14" font-weight="bold">42</text>
                    
                    <!-- Largo = 90 -->
                    <line x1="170" y1="255" x2="335" y2="207" stroke="#444" stroke-width="1" />
                    <text x="255" y="245" font-size="14" font-weight="bold">90</text>
                </svg>
            </div>

            <p>Halle el área que hay que pintar.</p>
        </div>
    `;

    return {
        html: html,
        respuesta: "Radio r = 42/2 = 21 cm. Área exterior: Base = 90*42 = 3780 cm²; 2 caras front/tras de caja = 2*(42*34) = 2856 cm²; 2 caras laterales de caja = 2*(90*34) = 6120 cm²; 2 extremos semicirculares de tapa = 2*(0.5*pi*r^2) = pi*(21)^2 = 441*pi ≈ 1385.44 cm²; superficie curva semicilíndrica = (0.5*2*pi*r)*longitud = pi*r*90 = 21*90*pi = 1890*pi ≈ 5937.61 cm². Área total exterior = 3780 + 2856 + 6120 + 441*pi + 1890*pi = 12756 + 2331*pi ≈ 20078.74 cm² ≈ 20100 cm² (3 c.s.)."
    };
}
