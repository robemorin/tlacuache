/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 7
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 2.4.1 (Funciones y modelos de decaimiento exponencial)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos exponenciales",
    seccion: "Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo de decaimiento exponencial para la retención de información",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>El profesor Wei observó que los alumnos tienen dificultades para recordar la información presentada en sus clases.</p>
            <p>Modeló el porcentaje de información retenida, $R$, mediante la función:</p>
            <p style="text-align: center; margin: 15px 0;">
                $$R(t) = 100 e^{-pt}, \\quad t \\ge 0$$
            </p>
            <p>donde $t$ es el número de días transcurridos desde la clase.</p>
            <p>Comprobó que $1\\text{ día}$ después de la clase, los alumnos habían olvidado el $50\\%$ de la información presentada.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor de $p$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Utilice este modelo para hallar el porcentaje de información retenida por sus alumnos $36\\text{ horas}$ después de la clase del profesor Wei.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            
            <p>Basándose en su modelo, el profesor Wei cree que sus alumnos siempre retendrán alguna parte de la información de su clase.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Indique una razón matemática por la cual el profesor Wei podría creer esto.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba una posible limitación del dominio del modelo.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
            <tlacuache-renglon n="14" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Al olvidar el 50%, retienen el 50%: R(1) = 50 => 100 e^(-p*1) = 50 => e^(-p) = 0.5 => -p = ln(0.5) => p = ln(2) ≈ 0.693 (0.693147...).  (b) 36 horas = 1.5 días. R(1.5) = 100 e^(-0.693147... * 1.5) ≈ 35.4% (35.3553...).  (c) La función exponencial e^(-pt) > 0 para todo t real (posee una asíntota horizontal en R = 0), por lo que R(t) nunca llega a ser cero.  (d) Valores grandes de t no son realistas (la esperanza de vida es finita / el ser humano no vive indefinidamente), o para valores muy grandes de t el modelo deja de ser aplicable."
    };
}
