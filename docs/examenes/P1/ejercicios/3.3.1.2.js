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
    tema: "Geometría y Trigonometría",
    subtema: "Geometría de coordenadas",
    seccion: "Punto medio y distancia entre dos puntos",
    titulo: "Distancia y punto medio en 3D (Vía férrea)",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Una vía férrea inclinada asciende en línea recta por la ladera de una colina empinada, tal y como se muestra en la figura.</p>
            
            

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
            <div>Continua la la siguiente hoja...</div>
        </div>
        <div class="problema-ib" style="page-break-before: always;"><p><strong>... Continua ${i}.</strong> </p><tlacuache-renglon n="30" color="gray" alto="30"/></div>
    `;

    return {
        html: html,
        respuesta: "(a) d = sqrt((20-140)^2 + (5-15)^2 + (250-0)^2) = sqrt(14400 + 100 + 62500) = sqrt(77000) ≈ 277 m (277.488... m)  (b) M = ((140+20)/2, (15+5)/2, (0+250)/2) = (80, 10, 125)  (c) 125 m"
    };
}
