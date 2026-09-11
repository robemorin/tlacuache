/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 1
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 4.3.4 (Línea de regresión lineal)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Correlación y regresión",
    seccion: "Línea de regresión lineal",
    titulo: "Relación lineal entre edad y tiempo en carrera de 5000 m",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Eduardo cree que existe una relación lineal entre la edad de los corredores varones y el tiempo que tardan en correr 5000 metros.</p>
            <p>Para poner a prueba esta teoría, anota la edad ($x$ años) de ocho varones y el tiempo ($t$ minutos) que tardan en completar una única carrera de 5000 m. Los resultados que obtiene Eduardo se presentan en la siguiente tabla y en el siguiente diagrama de dispersión.</p>
            
            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 12px; font-weight: bold;">$x$ (años)</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">18</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">24</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">28</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">36</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">40</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">46</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">52</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">62</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 12px; font-weight: bold;">$t$ (minutos)</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">29,4</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">29,2</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">31,1</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">33,6</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">32,2</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">33,1</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">35,2</td>
                        <td style="border: 1px solid black; padding: 6px 10px;">40,4</td>
                    </tr>
                </table>
            </div>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <svg viewBox="0 0 420 270" width="390" height="250" xmlns="http://www.w3.org/2000/svg" style="font-family: serif; display: block;">
                    <!-- Cuadrícula -->
                    <g stroke="#cfcfcf" stroke-width="0.8">
                        <line x1="60" y1="35" x2="60" y2="195" /><line x1="68" y1="35" x2="68" y2="195" /><line x1="76" y1="35" x2="76" y2="195" /><line x1="84" y1="35" x2="84" y2="195" /><line x1="92" y1="35" x2="92" y2="195" />
                        <line x1="100" y1="35" x2="100" y2="195" /><line x1="108" y1="35" x2="108" y2="195" /><line x1="116" y1="35" x2="116" y2="195" /><line x1="124" y1="35" x2="124" y2="195" /><line x1="132" y1="35" x2="132" y2="195" />
                        <line x1="140" y1="35" x2="140" y2="195" /><line x1="148" y1="35" x2="148" y2="195" /><line x1="156" y1="35" x2="156" y2="195" /><line x1="164" y1="35" x2="164" y2="195" /><line x1="172" y1="35" x2="172" y2="195" />
                        <line x1="180" y1="35" x2="180" y2="195" /><line x1="188" y1="35" x2="188" y2="195" /><line x1="196" y1="35" x2="196" y2="195" /><line x1="204" y1="35" x2="204" y2="195" /><line x1="212" y1="35" x2="212" y2="195" />
                        <line x1="220" y1="35" x2="220" y2="195" /><line x1="228" y1="35" x2="228" y2="195" /><line x1="236" y1="35" x2="236" y2="195" /><line x1="244" y1="35" x2="244" y2="195" /><line x1="252" y1="35" x2="252" y2="195" />
                        <line x1="260" y1="35" x2="260" y2="195" /><line x1="268" y1="35" x2="268" y2="195" /><line x1="276" y1="35" x2="276" y2="195" /><line x1="284" y1="35" x2="284" y2="195" /><line x1="292" y1="35" x2="292" y2="195" />
                        <line x1="300" y1="35" x2="300" y2="195" /><line x1="308" y1="35" x2="308" y2="195" /><line x1="316" y1="35" x2="316" y2="195" /><line x1="324" y1="35" x2="324" y2="195" /><line x1="332" y1="35" x2="332" y2="195" />
                        <line x1="340" y1="35" x2="340" y2="195" />
                        <line x1="60" y1="195" x2="340" y2="195" /><line x1="60" y1="187" x2="340" y2="187" /><line x1="60" y1="179" x2="340" y2="179" /><line x1="60" y1="171" x2="340" y2="171" /><line x1="60" y1="163" x2="340" y2="163" />
                        <line x1="60" y1="155" x2="340" y2="155" /><line x1="60" y1="147" x2="340" y2="147" /><line x1="60" y1="139" x2="340" y2="139" /><line x1="60" y1="131" x2="340" y2="131" /><line x1="60" y1="123" x2="340" y2="123" />
                        <line x1="60" y1="115" x2="340" y2="115" /><line x1="60" y1="107" x2="340" y2="107" /><line x1="60" y1="99" x2="340" y2="99" /><line x1="60" y1="91" x2="340" y2="91" /><line x1="60" y1="83" x2="340" y2="83" />
                        <line x1="60" y1="75" x2="340" y2="75" /><line x1="60" y1="67" x2="340" y2="67" /><line x1="60" y1="59" x2="340" y2="59" /><line x1="60" y1="51" x2="340" y2="51" /><line x1="60" y1="43" x2="340" y2="43" /><line x1="60" y1="35" x2="340" y2="35" />
                    </g>
                    <!-- Marcas y etiquetas eje X -->
                    <g stroke="#000" stroke-width="1.2">
                        <line x1="60" y1="195" x2="60" y2="201" /><line x1="100" y1="195" x2="100" y2="201" /><line x1="140" y1="195" x2="140" y2="201" /><line x1="180" y1="195" x2="180" y2="201" />
                        <line x1="220" y1="195" x2="220" y2="201" /><line x1="260" y1="195" x2="260" y2="201" /><line x1="300" y1="195" x2="300" y2="201" /><line x1="340" y1="195" x2="340" y2="201" />
                    </g>
                    <g font-size="13" text-anchor="middle" fill="#000">
                        <text x="60" y="215">0</text><text x="100" y="215">10</text><text x="140" y="215">20</text><text x="180" y="215">30</text>
                        <text x="220" y="215">40</text><text x="260" y="215">50</text><text x="300" y="215">60</text><text x="340" y="215">70</text>
                    </g>
                    <!-- Marcas y etiquetas eje Y -->
                    <g stroke="#000" stroke-width="1.2">
                        <line x1="54" y1="195" x2="60" y2="195" /><line x1="54" y1="155" x2="60" y2="155" /><line x1="54" y1="115" x2="60" y2="115" /><line x1="54" y1="75" x2="60" y2="75" /><line x1="54" y1="35" x2="60" y2="35" />
                    </g>
                    <g font-size="13" text-anchor="end" fill="#000">
                        <text x="50" y="199">25</text><text x="50" y="159">30</text><text x="50" y="119">35</text><text x="50" y="79">40</text><text x="50" y="39">45</text>
                    </g>
                    <!-- Ejes con flechas -->
                    <line x1="60" y1="195" x2="355" y2="195" stroke="#000" stroke-width="1.2" />
                    <polygon points="355,195 348,192 348,198" fill="#000" />
                    <text x="362" y="199" font-size="15" font-style="italic">x</text>

                    <line x1="60" y1="195" x2="60" y2="20" stroke="#000" stroke-width="1.2" />
                    <polygon points="60,20 57,27 63,27" fill="#000" />
                    <text x="60" y="14" font-size="15" font-style="italic" text-anchor="middle">t</text>

                    <text x="200" y="235" font-size="14" text-anchor="middle">Edad</text>
                    <text x="18" y="115" font-size="14" text-anchor="middle" transform="rotate(-90 18 115)">Tiempo</text>

                    <!-- Puntos del diagrama de dispersión -->
                    <circle cx="132" cy="159.8" r="3.2" fill="#000" />
                    <circle cx="156" cy="161.4" r="3.2" fill="#000" />
                    <circle cx="172" cy="146.2" r="3.2" fill="#000" />
                    <circle cx="204" cy="126.2" r="3.2" fill="#000" />
                    <circle cx="220" cy="137.4" r="3.2" fill="#000" />
                    <circle cx="244" cy="130.2" r="3.2" fill="#000" />
                    <circle cx="268" cy="113.4" r="3.2" fill="#000" />
                    <circle cx="308" cy="71.8" r="3.2" fill="#000" />
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Para estos datos, halle el valor del coeficiente de correlación momento-producto de Pearson ($r$).</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Eduardo consulta un libro de texto de ciencias del deporte. Ahí lee que la siguiente información referida a $r$ se puede aplicar al ámbito del rendimiento deportivo.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <thead>
                        <tr style="background-color: #f9f9f9;">
                            <th style="border: 1px solid black; padding: 6px 18px;">Valor de $|r|$</th>
                            <th style="border: 1px solid black; padding: 6px 24px;">Descripción de la correlación</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid black; padding: 6px 18px;">$0 \\leq |r| < 0{,}4$</td>
                            <td style="border: 1px solid black; padding: 6px 24px;">débil</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid black; padding: 6px 18px;">$0{,}4 \\leq |r| < 0{,}8$</td>
                            <td style="border: 1px solid black; padding: 6px 24px;">moderada</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid black; padding: 6px 18px;">$0{,}8 \\leq |r| \\leq 1$</td>
                            <td style="border: 1px solid black; padding: 6px 24px;">fuerte</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Comente la respuesta que ha dado en el apartado (a), utilizando para ello la información que encontró Eduardo.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la ecuación de la recta de regresión de $t$ sobre $x$, dándola en la forma $t = ax + b$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <div>Continua a la siguiente hoja...</div>
        </div>

        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <p>Hubo un varón de 57 años que también participó en la carrera de 5000 m.</p>
            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto">Utilice la ecuación de la recta de regresión para estimar el tiempo que tardó en completar la carrera de 5000 m.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="22" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) r ≈ 0.933 (0.93343...)  (b) Existe una correlación fuerte (positiva) entre la edad y el tiempo.  (c) t = 0.228x + 24.3 (a ≈ 0.22770..., b ≈ 24.3153...)  (d) t = 0.22770...(57) + 24.3153... ≈ 37.3 minutos (37.294... minutos)"
    };
}
