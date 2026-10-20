/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 4
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 3.1.2 (Volumen de cuerpos compuestos)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen en curso",
    seccion: "Revisión",
    titulo: "Geometría y capacidad de un depósito en forma de pirámide invertida truncada",
    tipo: 2,
    puntos: 14
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 14]</p>
            <p>Un depósito de agua de gran tamaño tiene la forma de un trozo de pirámide recta invertida, cuya base cuadrada horizontal mide $80$ metros de lado. El punto $C$ es el centro de la base cuadrada y el punto $V$ es el vértice de la pirámide.</p>
            
            <p>La parte inferior del depósito es un cuadrado de $60$ metros de lado que es paralelo a la base de la pirámide, de modo que la profundidad del depósito es igual a $6$ metros, como se muestra en la figura.</p>

            <div style="text-align: center; margin: 20px 0;">
                <svg width="340" height="230" viewBox="0 0 340 230" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <text x="170" y="20" font-size="12" fill="#555" font-style="italic" text-anchor="middle">la figura no está dibujada a escala</text>
                    
                    <!-- Base superior M - P (80 m) -->
                    <polygon points="50,45 290,45 230,150 110,150" fill="#e8f4f8" stroke="#000" stroke-width="1.8"/>
                    
                    <!-- Linea horizontal superior MP -->
                    <line x1="50" y1="45" x2="290" y2="45" stroke="#000" stroke-width="2"/>
                    <!-- Base inferior NO (60 m) -->
                    <line x1="110" y1="150" x2="230" y2="150" stroke="#000" stroke-width="2"/>
                    
                    <!-- Lineas laterales MN y PO -->
                    <line x1="50" y1="45" x2="110" y2="150" stroke="#000" stroke-width="2"/>
                    <line x1="290" y1="45" x2="230" y2="150" stroke="#000" stroke-width="2"/>

                    <!-- Lineas discontinuas hacia el vertice V -->
                    <line x1="110" y1="150" x2="170" y2="215" stroke="#777" stroke-dasharray="4,4" stroke-width="1.2"/>
                    <line x1="230" y1="150" x2="170" y2="215" stroke="#777" stroke-dasharray="4,4" stroke-width="1.2"/>
                    <line x1="170" y1="45" x2="170" y2="215" stroke="#777" stroke-dasharray="3,3" stroke-width="1.2"/>

                    <!-- Puntos M, N, O, P, C, V -->
                    <circle cx="50" cy="45" r="3.5" fill="#000"/>
                    <circle cx="290" cy="45" r="3.5" fill="#000"/>
                    <circle cx="110" cy="150" r="3.5" fill="#000"/>
                    <circle cx="230" cy="150" r="3.5" fill="#000"/>
                    <circle cx="170" cy="45" r="3.5" fill="#000"/>
                    <circle cx="170" cy="215" r="3.5" fill="#000"/>

                    <text x="35" y="48" font-size="16" font-weight="bold">M</text>
                    <text x="298" y="48" font-size="16" font-weight="bold">P</text>
                    <text x="96" y="160" font-size="16" font-weight="bold">N</text>
                    <text x="236" y="160" font-size="16" font-weight="bold">O</text>
                    <text x="166" y="38" font-size="16" font-weight="bold">C</text>
                    <text x="166" y="228" font-size="16" font-weight="bold">V</text>

                    <!-- Cotas: 80 superior, 60 inferior, profundidad 6 -->
                    <text x="170" y="62" font-size="14" text-anchor="middle">80</text>
                    <text x="170" y="142" font-size="14" text-anchor="middle">60</text>
                    <line x1="245" y1="45" x2="245" y2="150" stroke="#444" stroke-width="1" stroke-dasharray="2,2"/>
                    <text x="252" y="102" font-size="14">6</text>
                </svg>
            </div>

            <p>La figura anterior muestra una sección transversal vertical ($MNOPC$) del depósito.</p>

            <ol class="ib-lista" type="a">
                <li><span class="ib-texto">Halle el ángulo de depresión desde $M$ hasta $N$. <span class="ib-puntos">[2]</span></span></li>
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Halle $CV$.</span></li>
                        <li><span class="ib-texto">A partir de lo anterior o de cualquier otro modo, muestre que el volumen del depósito es igual a $29\,600\\text{ m}^3$. <span class="ib-puntos">[5]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>Cada día se utilizan $80\\text{ m}^3$ de agua del depósito para regar.<br>
            Joshua afirma que, si no hay más agua que entre al depósito o que salga de él, cuando el depósito está lleno hay suficiente agua para regar durante al menos un año.</p>

            <ol class="ib-lista" type="a" start="3">
                <li><span class="ib-texto">Hallando un valor que resulte apropiado, determine si Joshua tiene razón. <span class="ib-puntos">[2]</span></span></li>
            </ol>

            <p>Para evitar que haya fugas de agua, se han pintado las cinco caras interiores del depósito con un material impermeable.</p>

            <ol class="ib-lista" type="a" start="4">
                <li><span class="ib-texto">Halle el área que se ha pintado. <span class="ib-puntos">[5]</span></span></li>
            </ol>
        </div>
    `;

    const respuesta = `
        <div class="respuesta-ib">
            <p><strong>Respuesta de la Pregunta ${i}</strong></p>
            <ol class="ib-lista" type="a">
                <li>
                    La distancia horizontal entre $M$ y $N$ es $\\dfrac{80 - 60}{2} = 10\\text{ m}$, y el desnivel vertical es de $6\\text{ m}$.<br>
                    $$\\tan(\\theta) = \\dfrac{6}{10} = 0{,}6 \\implies \\theta = \\arctan(0{,}6) \\approx 31{,}0^\\circ \\quad (0{,}540\\text{ rad})$$
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            Por semejanza de triángulos entre la mitad superior del trapecio y la pirámide completa:<br>
                            $$\\dfrac{40}{CV} = \\dfrac{30}{CV - 6}$$
                            $$40(CV - 6) = 30(CV) \\implies 40\\,CV - 240 = 30\\,CV \\implies 10\\,CV = 240 \\implies CV = 24\\text{ m}$$
                        </li>
                        <li>
                            El volumen del depósito truncado es la diferencia entre la pirámide mayor y la pirámide inferior descartada:<br>
                            $$V_{\\text{mayor}} = \\dfrac{1}{3} \\times 80^2 \\times 24 = \\dfrac{1}{3} \\times 6400 \\times 24 = 51\,200\\text{ m}^3$$
                            $$V_{\\text{menor}} = \\dfrac{1}{3} \\times 60^2 \\times (24 - 6) = \\dfrac{1}{3} \\times 3600 \\times 18 = 21\,600\\text{ m}^3$$
                            $$V_{\\text{depósito}} = 51\,200 - 21\,600 = 29\,600\\text{ m}^3$$
                        </li>
                    </ol>
                </li>
                <li>
                    Consumo anual de agua (tomando $365$ días):<br>
                    $$80 \\times 365 = 29\,200\\text{ m}^3$$
                    *(o bien dividiendo los días disponibles: $\\dfrac{29\,600}{80} = 370\\text{ días}$)*.<br>
                    Como $29\,600\\text{ m}^3 > 29\,200\\text{ m}^3$ (o $370\\text{ días} > 365\\text{ días}$), **Joshua tiene razón**.
                </li>
                <li>
                    Las 5 caras interiores corresponden al fondo cuadrado y a 4 caras laterales trapezoidales idénticas.<br>
                    - Área de la base inferior: $A_{\\text{base}} = 60 \\times 60 = 3600\\text{ m}^2$<br>
                    - Altura inclinada (apotema del trapecio lateral):<br>
                    $$s = \\sqrt{10^2 + 6^2} = \\sqrt{100 + 36} = \\sqrt{136} \\approx 11{,}6619\\text{ m}$$
                    - Área de las 4 caras laterales trapezoidales:<br>
                    $$A_{\\text{lateral}} = 4 \\times \\left( \\dfrac{80 + 60}{2} \\times \\sqrt{136} \\right) = 4 \\times (70 \\times \\sqrt{136}) = 280\\sqrt{136} \\approx 3265{,}33\\text{ m}^2$$
                    - Área total pintada:<br>
                    $$A_{\\text{total}} = 3600 + 3265{,}33 \\approx 6865\\text{ m}^2 \\quad (6870\\text{ m}^2 \\text{ a 3 c.s.})$$
                </li>
            </ol>
        </div>
    `;

    return { html, respuesta };
}
