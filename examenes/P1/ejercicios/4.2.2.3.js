/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 5
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 4.2.2 (Histogramas y diagramas de caja y bigotes)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Estadística descriptiva",
    seccion: "Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja y bigotes (Días de baja)",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Se fue anotando el número de días de permiso por enfermedad que solicitaba cada empleado de una empresa a lo largo de un año. Los datos se organizaron en un diagrama de caja y bigotes, tal y como se muestra a continuación:</p>
            
            <div style="text-align: center; margin: 20px 0;">
                <svg viewBox="0 0 450 140" width="400" height="125" style="display: inline-block; max-width: 100%; font-family: 'Times New Roman', serif;">
                    <!-- Escala: 0 a 20 en 320px -> 16px por unidad -->
                    <!-- Eje horizontal principal -->
                    <line x1="50" y1="90" x2="370" y2="90" stroke="#333" stroke-width="1.5" />
                    
                    <!-- Ticks -->
                    <line x1="50" y1="90" x2="50" y2="98" stroke="#333" stroke-width="1.5" />
                    <text x="50" y="112" font-size="13" text-anchor="middle">0</text>
                    
                    <line x1="130" y1="90" x2="130" y2="98" stroke="#333" stroke-width="1.5" />
                    <text x="130" y="112" font-size="13" text-anchor="middle">5</text>
                    
                    <line x1="210" y1="90" x2="210" y2="98" stroke="#333" stroke-width="1.5" />
                    <text x="210" y="112" font-size="13" text-anchor="middle">10</text>
                    
                    <line x1="290" y1="90" x2="290" y2="98" stroke="#333" stroke-width="1.5" />
                    <text x="290" y="112" font-size="13" text-anchor="middle">15</text>
                    
                    <line x1="370" y1="90" x2="370" y2="98" stroke="#333" stroke-width="1.5" />
                    <text x="370" y="112" font-size="13" text-anchor="middle">20</text>
                    
                    <text x="210" y="132" font-size="13" text-anchor="middle">Número de días de baja</text>
                    
                    <!-- Boxplot: Min=2 (x=82), Q1=6 (x=146), Mediana=8 (x=178), Q3=11 (x=226), Max=18 (x=338) -->
                    <!-- Bigote izquierdo -->
                    <line x1="82" y1="50" x2="146" y2="50" stroke="#000" stroke-width="1.5" />
                    <line x1="82" y1="35" x2="82" y2="65" stroke="#000" stroke-width="1.5" />
                    
                    <!-- Caja -->
                    <rect x="146" y="30" width="80" height="40" fill="#fff" stroke="#000" stroke-width="1.5" />
                    
                    <!-- Línea de mediana -->
                    <line x1="178" y1="30" x2="178" y2="70" stroke="#000" stroke-width="1.8" />
                    
                    <!-- Bigote derecho -->
                    <line x1="226" y1="50" x2="338" y2="50" stroke="#000" stroke-width="1.5" />
                    <line x1="338" y1="35" x2="338" y2="65" stroke="#000" stroke-width="1.5" />
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Para estos datos, escriba:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">El número mínimo de días de permiso por enfermedad solicitados durante ese año.</span></li>
                        <li><span class="ib-texto">El primer cuartil.</span></li>
                        <li><span class="ib-texto">La mediana.</span></li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            
            <p>Paul afirma que este diagrama de caja y bigotes se puede utilizar para deducir que el porcentaje de empleados que solicitaron menos de seis días de permiso por enfermedad es menor que el porcentaje de empleados que solicitaron más de once días de permiso por enfermedad.</p>
            
            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Indique si Paul tiene razón. Justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="12" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) Mínimo = 2  (ii) Q1 = 6  (iii) Mediana = 8  (b) Paul no tiene razón (es incorrecto). Justificación: Menos de 6 días corresponde a menos de Q1, que representa el 25% inferior de los empleados. Más de 11 días corresponde a más de Q3, que también representa el 25% superior de los empleados. Ambos porcentajes son iguales (aproximadamente 25%)."
    };
}
