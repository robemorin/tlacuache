/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 2
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 1.2.3 (Aplicaciones de crecimiento y decrecimiento)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen en curso",
    seccion: "Revisión",
    titulo: "Modelización de solicitudes universitarias y plazas disponibles mediante progresiones",
    tipo: 2,
    puntos: 16
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 16]</p>
            <p>En el equipo de admisiones de una nueva universidad están tratando de predecir el número de solicitudes de alumnos que recibirán cada año.</p>
            <p>Sea $n$ el número de años que lleva funcionando la universidad. El equipo de admisiones obtiene los siguientes datos correspondientes a los dos primeros años.</p>
            
            <div style="margin: 15px auto; max-width: 480px; overflow-x: auto;">
                <table class="ib-tabla" style="width: 100%; text-align: center; border-collapse: collapse;">
                    <thead>
                        <tr style="background-color: #f2f2f2;">
                            <th style="border: 1px solid #444; padding: 6px;">Año ($n$)</th>
                            <th style="border: 1px solid #444; padding: 6px;">Número de solicitudes recibidas el año $n$</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid #444; padding: 6px;">$1$</td>
                            <td style="border: 1px solid #444; padding: 6px;">$12\,300$</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #444; padding: 6px;">$2$</td>
                            <td style="border: 1px solid #444; padding: 6px;">$12\,669$</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <ol class="ib-lista" type="a">
                <li><span class="ib-texto">Calcule el aumento porcentual de las solicitudes entre el primer año y el segundo. <span class="ib-puntos">[2]</span></span></li>
            </ol>

            <p>Se supone que el número de alumnos que solicitan plaza en esta universidad cada año sigue una progresión geométrica $u_n$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Escriba la razón común de la progresión.</span></li>
                        <li><span class="ib-texto">Halle una expresión para $u_n$.</span></li>
                        <li><span class="ib-texto">Halle el número de solicitudes de alumnos que la universidad espera recibir cuando $n = 11$. Exprese la respuesta redondeando al número entero más próximo. <span class="ib-puntos">[4]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>El primer año, esta universidad tenía $10\,380$ plazas disponibles para solicitantes. El equipo de admisiones anunció que, cada año, aumentaría en $600$ el número de plazas disponibles.<br>
            Sea $v_n$ el número de plazas que hay disponibles en esta universidad el año $n$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li><span class="ib-texto">Escriba una expresión para $v_n$. <span class="ib-puntos">[2]</span></span></li>
            </ol>

            <p>Durante los 10 primeros años de funcionamiento de la universidad, se han cubierto todas las plazas. Los alumnos que consiguen plaza pagan $\\text{USD } 80$ cada uno en concepto de cuota de admisión.</p>

            <ol class="ib-lista" type="a" start="4">
                <li><span class="ib-texto">Calcule la cantidad total que se ha pagado a la universidad en concepto de cuotas de admisión durante los 10 primeros años. <span class="ib-puntos">[3]</span></span></li>
            </ol>

            <p>Cuando $n = k$, el número de plazas disponibles superará, por vez primera, el número de alumnos que solicitan plaza.</p>

            <ol class="ib-lista" type="a" start="5">
                <li><span class="ib-texto">Halle $k$. <span class="ib-puntos">[3]</span></span></li>
                <li><span class="ib-texto">Indique si, para todo $n > k$, la universidad tendrá plazas disponibles para todos los solicitantes. Justifique su respuesta. <span class="ib-puntos">[2]</span></span></li>
            </ol>
        </div>
    `;

    const respuesta = `
        <div class="respuesta-ib">
            <p><strong>Respuesta de la Pregunta ${i}</strong></p>
            <ol class="ib-lista" type="a">
                <li>
                    $$\\text{Aumento porcentual} = \\dfrac{12\\,669 - 12\\,300}{12\\,300} \\times 100\\,\\% = \\dfrac{369}{12\\,300} \\times 100\\,\\% = 3\\,\\%$$
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$r = 1{,}03$</li>
                        <li>$u_n = 12\\,300 \\times (1{,}03)^{n-1}$</li>
                        <li>$u_{11} = 12\\,300 \\times (1{,}03)^{10} \\approx 16\\,530{,}17... \\approx 16\\,530$ solicitudes</li>
                    </ol>
                </li>
                <li>
                    $v_n = 10\\,380 + 600(n - 1) = 600n + 9780$
                </li>
                <li>
                    El total de plazas cubiertas en los 10 primeros años es la suma de una progresión aritmética $S_{10}$:<br>
                    $$S_{10} = \\dfrac{10}{2}(2(10\\,380) + 9(600)) = 5(20\\,760 + 5\\,400) = 5(26\\,160) = 130\\,800 \\text{ alumnos}$$
                    $$\\text{Total pagado} = 130\\,800 \\times 80 = 10\\,464\\,000 \\text{ USD}$$
                </li>
                <li>
                    Buscamos el menor entero $k$ tal que $v_k > u_k$:<br>
                    Para $n = 12$: $u_{12} \\approx 17\\,026$ y $v_{12} = 16\\,980$ ($v < u$)<br>
                    Para $n = 13$: $u_{13} \\approx 17\\,537$ y $v_{13} = 17\\,580$ ($v > u$)<br>
                    Por lo tanto, $k = 13$.
                </li>
                <li>
                    **No.**<br>
                    Como $u_n$ es un modelo de crecimiento geométrico (exponencial con base $1{,}03 > 1$) y $v_n$ es un modelo lineal (aritmético), la tasa de crecimiento exponencial eventualmente superará a la tasa de crecimiento lineal.<br>
                    *(De hecho, a partir de $n = 24$, $u_{24} \\approx 24\\,275 > v_{24} = 24\\,180$, por lo que volverá a haber más solicitantes que plazas).*
                </li>
            </ol>
        </div>
    `;

    return { html, respuesta };
}
