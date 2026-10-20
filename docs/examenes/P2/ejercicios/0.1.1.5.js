/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 5
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 4.5.3 (Distribución Normal y Binomial combinadas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Temporal",
    subtema: "Examen en curso",
    seccion: "Revisión",
    titulo: "Lanzamiento de dardos: distribución normal, binomial y probabilidad condicionada",
    tipo: 2,
    puntos: 14
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 14]</p>
            <p>Arianne juega una partida de dardos.</p>
            
            <div style="text-align: center; margin: 15px 0;">
                <svg width="180" height="180" viewBox="0 0 180 180" style="max-width: 100%; height: auto;">
                    <circle cx="90" cy="90" r="80" stroke="#000" stroke-width="2" fill="#fafafa"/>
                    <circle cx="90" cy="90" r="55" stroke="#444" stroke-width="1.5" fill="#f0f0f0"/>
                    <circle cx="90" cy="90" r="30" stroke="#000" stroke-width="1.5" fill="#e0e0e0"/>
                    <circle cx="90" cy="90" r="10" stroke="#000" stroke-width="1.5" fill="#c0c0c0"/>
                    <circle cx="90" cy="90" r="2.5" fill="#000"/>
                    <text x="96" y="86" font-size="14" font-weight="bold" font-family="'Times New Roman', serif;">O</text>
                </svg>
            </div>

            <p>La distancia entre el lugar donde se clavan los dardos de Arianne y el centro ($O$) de la diana sigue una distribución normal de media $10\\text{ cm}$ y desviación típica igual a $3\\text{ cm}$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la probabilidad de que Arianne:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Clave un dardo a menos de $13\\text{ cm}$ de $O$.</span></li>
                        <li><span class="ib-texto">Clave un dardo a más de $15\\text{ cm}$ de $O$. <span class="ib-puntos">[3]</span></span></li>
                    </ol>
                </li>
            </ol>

            <p>Cada uno de los lanzamientos de Arianne es independiente de sus lanzamientos anteriores.</p>

            <ol class="ib-lista" type="a" start="2">
                <li><span class="ib-texto">Halle la probabilidad de que Arianne clave dos dardos consecutivos a más de $15\\text{ cm}$ de $O$. <span class="ib-puntos">[2]</span></span></li>
            </ol>

            <p>En una partida, cada jugador lanza tres dardos en cada turno. El jugador consigue un punto si clava todos los dardos (los tres) dentro de la zona central que hay alrededor de $O$. Cuando Arianne lanza un dardo, la probabilidad de que lo clave dentro de esta zona es igual a $0{,}8143$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li><span class="ib-texto">Halle la probabilidad de que Arianne no consiga un punto en uno de esos turnos donde lanza tres dardos. <span class="ib-puntos">[2]</span></span></li>
            </ol>

            <p>En la partida Arianne tiene diez turnos, cada uno con tres dardos.</p>

            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto"></span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">Halle la probabilidad de que Arianne obtenga al menos 5 puntos en esta partida.</span></li>
                        <li><span class="ib-texto">Halle la probabilidad de que Arianne obtenga al menos 5 puntos y menos de 8 puntos.</span></li>
                        <li><span class="ib-texto">Sabiendo que Arianne obtiene al menos 5 puntos, halle la probabilidad de que Arianne obtenga menos de 8 puntos. <span class="ib-puntos">[7]</span></span></li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    const respuesta = `
        <div class="respuesta-ib">
            <p><strong>Respuesta de la Pregunta ${i}</strong></p>
            <p>Sea $X$ la distancia al centro $O$, con $X \\sim \\mathrm{N}(10, 3^2)$.</p>
            <ol class="ib-lista" type="a">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$$\\mathrm{P}(X < 13) = \\mathrm{P}\\left(Z < \\dfrac{13 - 10}{3}\\right) = \\mathrm{P}(Z < 1) \\approx 0{,}841 \\quad (0{,}841344...)$$</li>
                        <li>$$\\mathrm{P}(X > 15) = \\mathrm{P}\\left(Z > \\dfrac{15 - 10}{3}\\right) = \\mathrm{P}(Z > 1{,}667) \\approx 0{,}0478 \\quad (0{,}047790...)$$</li>
                    </ol>
                </li>
                <li>
                    Por independencia:
                    $$\\mathrm{P}(\\text{ambos } > 15) = (0{,}047790)^2 \\approx 0{,}00228 \\quad (2{,}28 \\times 10^{-3})$$
                </li>
                <li>
                    La probabilidad de conseguir un punto en el turno (clavar los 3 dardos) es:
                    $$p = (0{,}8143)^3 \\approx 0{,}53995$$
                    Por lo tanto, la probabilidad de no conseguir punto es:
                    $$1 - p = 1 - (0{,}8143)^3 = 1 - 0{,}53995 \\approx 0{,}460 \\quad (0{,}46005)$$
                </li>
                <li>
                    Sea $Y$ el número de puntos obtenidos en 10 turnos, donde $Y \\sim \\mathrm{B}(10, 0{,}53995)$.
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>$$\\mathrm{P}(Y \\ge 5) = 1 - \\mathrm{P}(Y \\le 4) \\approx 0{,}717 \\quad (0{,}71665)$$</li>
                        <li>$$\\mathrm{P}(5 \\le Y < 8) = \\mathrm{P}(5 \\le Y \\le 7) = \\mathrm{P}(Y \\le 7) - \\mathrm{P}(Y \\le 4) \\approx 0{,}628 \\quad (0{,}62779)$$</li>
                        <li>
                            Probabilidad condicionada:
                            $$\\mathrm{P}(Y < 8 \\mid Y \\ge 5) = \\dfrac{\\mathrm{P}(5 \\le Y < 8)}{\\mathrm{P}(Y \\ge 5)} = \\dfrac{0{,}62779}{0{,}71665} \\approx 0{,}876$$
                        </li>
                    </ol>
                </li>
            </ol>
        </div>
    `;

    return { html, respuesta };
}
