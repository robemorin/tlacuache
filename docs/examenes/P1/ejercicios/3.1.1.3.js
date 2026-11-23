// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 1
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 3.1.1 (Área superficial de cuerpos compuestos)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.1. Área superficial de cuerpos compuestos",
    titulo: "Área de superficie del tejado de una caseta de perro",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>La vista frontal de una caseta para perros está formada por un cuadrado con un triángulo isósceles en la parte superior. La caseta mide $1.35\\text{ m}$ de altura total y $0.9\\text{ m}$ de ancho, y se asienta sobre una base cuadrada de $0.9\\text{ m} \\times 0.9\\text{ m}$.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="400" height="260" viewBox="0 0 400 260" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Perspectiva isométrica idéntica al examen original del IB -->
                    <!-- Vértices en vista isométrica con esquina frontal inferior en (200, 220): -->
                    <!-- Base cuadrada sobre el suelo: -->
                    <!-- Esquina izquierda base: (100, 175) -->
                    <!-- Esquina frontal base: (200, 220) -->
                    <!-- Esquina derecha base: (300, 175) -->

                    <!-- Base y aristas inferiores -->
                    <polyline points="100,175 200,220 300,175" fill="none" stroke="#000" stroke-width="1.8"/>

                    <!-- Paredes verticales de altura 0.9m (110 px): -->
                    <!-- Izquierda: (100, 175) -> (100, 65) -->
                    <!-- Frontal: (200, 220) -> (200, 110) -->
                    <!-- Derecha: (300, 175) -> (300, 65) -->
                    <line x1="100" y1="175" x2="100" y2="65" stroke="#000" stroke-width="1.8"/>
                    <line x1="200" y1="220" x2="200" y2="110" stroke="#000" stroke-width="1.8"/>
                    <line x1="300" y1="175" x2="300" y2="65" stroke="#000" stroke-width="1.8"/>

                    <!-- Aristas superiores de las paredes cuadradas -->
                    <line x1="100" y1="65" x2="200" y2="110" stroke="#000" stroke-width="1.8"/>
                    <line x1="200" y1="110" x2="300" y2="65" stroke="#000" stroke-width="1.8"/>

                    <!-- Vértice superior del frontón triangular frontal en (150, 35) -->
                    <!-- Triángulo isósceles de la cara frontal (izquierda): -->
                    <!-- Va desde (100, 65) hasta (150, 35) y baja a (200, 110) -->
                    <polyline points="100,65 150,35 200,110" fill="none" stroke="#000" stroke-width="2"/>

                    <!-- Cumbrera superior del tejado hacia atrás en dirección isométrica (vector dx=+100, dy=-45) -->
                    <!-- Desde (150, 35) hasta (250, -10) -> ajustado a (150, 35) a (250, -10 approx, centrado en viewBox): -->
                    <line x1="150" y1="35" x2="250" y2="-10" stroke="#000" stroke-width="2" display="none"/>
                    
                    <!-- Faldón derecho del tejado que baja hacia la esquina superior derecha (300, 65) -->
                    <line x1="150" y1="35" x2="250" y2="-10" stroke="#000" stroke-width="1.8" display="none"/>
                    <line x1="250" y1="-10" x2="300" y2="65" stroke="#000" stroke-width="1.8" display="none"/>

                    <!-- Versión centrada perfecta con cumbrera visible dentro del viewBox (Y + 25px): -->
                    <!-- Vértice frontal cumbrera: (150, 50) -->
                    <!-- Cumbrera hacia atrás: de (150, 50) a (250, 10) -->
                    <line x1="150" y1="40" x2="250" y2="0" stroke="#000" stroke-width="1.8"/>
                    <!-- Vertiente trasera derecha que baja de (250, 0) a (300, 65) -->
                    <line x1="250" y1="0" x2="300" y2="65" stroke="#000" stroke-width="1.8"/>

                    <!-- Acotación ancho frontal (0.9): debajo de arista (100, 175) a (200, 220) -->
                    <line x1="95" y1="185" x2="195" y2="230" stroke="#444" stroke-width="1"/>
                    <polyline points="102,183 95,185 100,192" fill="none" stroke="#444" stroke-width="1"/>
                    <polyline points="190,223 195,230 188,232" fill="none" stroke="#444" stroke-width="1"/>
                    <text x="135" y="215" font-size="14" font-style="italic" text-anchor="middle">0.9</text>

                    <!-- Acotación profundidad base (0.9): debajo de arista (200, 220) a (300, 175) -->
                    <line x1="205" y1="230" x2="305" y2="185" stroke="#444" stroke-width="1"/>
                    <polyline points="212,232 205,230 210,223" fill="none" stroke="#444" stroke-width="1"/>
                    <polyline points="300,192 305,185 298,183" fill="none" stroke="#444" stroke-width="1"/>
                    <text x="265" y="215" font-size="14" font-style="italic" text-anchor="middle">0.9</text>

                    <!-- Acotación altura total (1.35): a la izquierda -->
                    <line x1="65" y1="40" x2="65" y2="175" stroke="#444" stroke-width="1"/>
                    <polyline points="62,47 65,40 68,47" fill="none" stroke="#444" stroke-width="1"/>
                    <polyline points="62,168 65,175 68,168" fill="none" stroke="#444" stroke-width="1"/>
                    <text x="50" y="112" font-size="14" font-style="italic" text-anchor="middle">1.35</text>

                    <!-- Línea de cota horizontal tenue desde cumbrera hasta la barra de altura -->
                    <line x1="65" y1="40" x2="150" y2="40" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
                    <!-- Línea de cota horizontal tenue desde base hasta la barra de altura -->
                    <line x1="65" y1="175" x2="100" y2="175" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
                </svg>
            </div>

            <p>Se van a pintar las dos superficies rectangulares exteriores del tejado de la caseta.</p>
            <p>Halle el área total que se va a pintar.</p>

            <div style="text-align: right; font-size: 0.85em; font-style: italic; color: #555; margin-top: 5px;">(Esta pregunta continúa en la página siguiente)</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <tlacuache-renglon n="24" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <p>Como la sección inferior de la pared es un cuadrado de lado $0.9\\text{ m}$, su altura vertical es $0.9\\text{ m}$.</p>
        <p>Altura del triángulo frontal del tejado: $h = 1.35 - 0.9 = 0.45\\text{ m}$.</p>
        <p>Semiancho de la base del triángulo: $\\dfrac{0.9}{2} = 0.45\\text{ m}$.</p>
        <p>Longitud inclinada de cada vertiente del tejado (hipotenusa):</p>
        <p>$$L = \\sqrt{0.45^2 + 0.45^2} = \\sqrt{0.405} \\approx 0.636396\\dots\\text{ m} \\quad \\left(0.45\\sqrt{2}\\right)$$</p>
        <p>Área de una superficie rectangular del tejado: $\\sqrt{0.405} \\times 0.9 \\approx 0.572756\\dots\\text{ m}^2$.</p>
        <p>Área total a pintar (dos vertientes):</p>
        <p>$$\\text{Área} = 2 \\times 0.9 \\times \\sqrt{0.405} \\approx 1.15\\text{ m}^2 \\quad (1.14551\\dots\\text{ m}^2 \\text{ o } 0.81\\sqrt{2}\\text{ m}^2)$$</p>
    `;

    return { html, respuesta };
}
