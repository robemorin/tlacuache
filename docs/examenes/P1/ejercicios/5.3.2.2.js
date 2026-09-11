/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 12
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 5.3.2 (Optimización y aplicaciones de la derivada)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Optimización",
    seccion: "Problemas de optimización en contexto",
    titulo: "Optimización del área de la tapa de una caja de regalo triangular",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Ellis diseña una caja de regalo. La parte superior (tapa) de la caja de regalo tiene la forma de un triángulo rectángulo $GIK$, con el ángulo recto en $I$.</p>
            <p>Dentro de este triángulo hay inscrita una sección rectangular $HIJL$. Las longitudes de $GH$, $JK$, $HL$ y $LJ$ son $p\\text{ cm}$, $q\\text{ cm}$, $8\\text{ cm}$ y $6\\text{ cm}$, respectivamente.</p>

            <div style="text-align: center; margin: 15px 0;">
                <svg width="340" height="220" viewBox="0 0 340 220" style="max-width: 100%; height: auto; font-family: sans-serif;">
                    <!-- Triángulo rectángulo GIK con ángulo recto en I (arriba izquierda) -->
                    <!-- Vértices: I en (60, 30), G en (60, 190), K en (300, 30) -->
                    <polygon points="60,190 60,30 300,30" fill="#f8f9fa" stroke="#1a73e8" stroke-width="2"/>
                    
                    <!-- Ángulo recto en I -->
                    <polyline points="60,42 72,42 72,30" fill="none" stroke="#333" stroke-width="1.2"/>

                    <!-- Rectángulo HIJL inscrito: I(60,30), H(60,110), L(160,110), J(160,30) -->
                    <polygon points="60,30 160,30 160,110 60,110" fill="#e8f0fe" stroke="#333" stroke-width="1.5"/>

                    <!-- Vértices -->
                    <text x="45" y="32" font-size="13" font-weight="bold">I</text>
                    <text x="45" y="115" font-size="13" font-weight="bold">H</text>
                    <text x="45" y="195" font-size="13" font-weight="bold">G</text>
                    <text x="165" y="115" font-size="13" font-weight="bold">L</text>
                    <text x="160" y="24" font-size="13" font-weight="bold">J</text>
                    <text x="305" y="32" font-size="13" font-weight="bold">K</text>

                    <!-- Cotas y medidas -->
                    <!-- HL = 8 (horizontal) -->
                    <text x="105" y="125" font-size="12" fill="#1a73e8" font-weight="bold">8</text>
                    <!-- LJ = 6 (vertical) -->
                    <text x="166" y="75" font-size="12" fill="#1a73e8" font-weight="bold">6</text>
                    <!-- GH = p (vertical abajo) -->
                    <text x="48" y="155" font-size="12" font-style="italic" fill="#d93025">p</text>
                    <!-- JK = q (horizontal derecha) -->
                    <text x="225" y="24" font-size="12" font-style="italic" fill="#d93025">q</text>

                    <text x="15" y="210" font-size="10" fill="#777" font-style="italic">la figura no está a escala</text>
                </svg>
            </div>

            <p>El área de la parte superior de la caja de regalo es $A\\text{ cm}^2$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Halle $A$ en función de $p$ y $q$.</span></li>
                        <li><span class="ib-texto">Demuestre que $A = \\dfrac{192}{q} + 3q + 48$.</span></li>
                    </ol>
                    <span class="ib-mark">[4]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle $\\dfrac{\\text{d}A}{\\text{d}q}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            
            <p>Ellis desea hallar el valor de $q$ que minimiza el área de la parte superior de la caja de regalo.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Escriba una ecuación que Ellis podría resolver para hallar este valor de $q$.</span></li>
                        <li><span class="ib-texto">A partir de lo anterior, o de cualquier otro modo, halle dicho valor de $q$.</span></li>
                    </ol>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <div style="text-align: right; font-style: italic; margin-top: 10px;">Continúa en la siguiente página...</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continuación de la pregunta ${i}.</strong></p>
            <tlacuache-renglon n="30" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) El triángulo rectángulo total tiene catetos GI = p + 6 y IK = q + 8. Su área es A = 0.5 * (p + 6)(q + 8) = 0.5 * p * q + 4p + 3q + 24 (o sumando las áreas de las 3 partes: 48 + 0.5*8*p + 0.5*6*q).  (a)(ii) Por semejanza de triángulos: 8 / p = q / 6 => p * q = 48 => p = 48 / q. Sustituyendo en la expresión del área: A = 0.5 * (48/q + 6)(q + 8) = 0.5 * (48 + 384/q + 6q + 48) = 192/q + 3q + 48.  (b) Derivada: dA/dq = -192 / q^2 + 3.  (c)(i) Para minimizar el área, igualamos la primera derivada a cero: -192 / q^2 + 3 = 0.  (c)(ii) 3 = 192 / q^2 => q^2 = 64 => q = 8 cm (descartando la solución negativa ya que q > 0)."
    };
}
