import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, muestreo, caja y bigotes y varianza",
    tipo: 1,
    puntos: 17,
    traza: "2023NOVAASL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> 
      Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada pregunta.
    </p>
    <div class="aviso-hoja-aparte">No escriba soluciones en esta página.</div>

    <div class="max-mark">[Puntuación máxima: 17]</div>
    </div>

    <p>Una compañía de ballet representa <em>La Bella Durmiente</em> todos los años. El año pasado realizaron un total de $60$ funciones en su teatro, que tiene un aforo máximo de $800$ personas. El número de entradas vendidas, $n$, en cada función se muestra en la siguiente tabla de frecuencias.</p>

    <table class="datos">
      <tr>
        <th>Número de entradas vendidas, $n$</th>
        <th>Número de funciones</th>
      </tr>
      <tr><td>$0 < n \\le 200$</td><td>$3$</td></tr>
      <tr><td>$200 < n \\le 400$</td><td>$p$</td></tr>
      <tr><td>$400 < n \\le 600$</td><td>$18$</td></tr>
      <tr><td>$600 < n \\le 800$</td><td>$30$</td></tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a)
        <div class="subinciso">(i) <strong>Halle</strong> el valor de $p$.</div>
        <div class="subinciso">(ii) <strong>Escriba</strong> la clase modal.</div>
      </div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>El siguiente gráfico de frecuencias acumuladas también muestra estos datos.</p>

    <div class="diagrama-centro">
      <svg id="svg-p7b" width="390" height="235" viewBox="0 0 390 235" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, sans-serif; font-size: 10.5px;">
        <g id="grid-p7b" stroke="#94a3b8" stroke-width="0.6"></g>
        <!-- Eje x (y=195) -->
        <line x1="55" y1="195" x2="368" y2="195" stroke="#111" stroke-width="1.2"/>
        <polyline points="362,191 368,195 362,199" fill="none" stroke="#111" stroke-width="1.2"/>
        <!-- Eje y (x=55) -->
        <line x1="55" y1="195" x2="55" y2="12" stroke="#111" stroke-width="1.2"/>
        <polyline points="51,18 55,12 59,18" fill="none" stroke="#111" stroke-width="1.2"/>
        <!-- Etiquetas -->
        <g id="labels-p7b" fill="#111"></g>
        <text x="205" y="226" text-anchor="middle" font-size="11">número de entradas vendidas</text>
        <text x="16" y="110" text-anchor="middle" font-size="11" transform="rotate(-90 16 110)">frecuencia acumulada</text>
        <!-- Curva de frecuencia acumulada -->
        <path id="curva-p7b" d="" fill="none" stroke="#111" stroke-width="1.7"/>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) Utilice la curva de frecuencias acumuladas para <strong>estimar</strong>:
        <div class="subinciso">(i) la mediana del número de entradas vendidas;</div>
        <div class="subinciso">(ii) el número de funciones en las que se vendió al menos el $80\\%$ de las entradas.</div>
      </div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <p>Después de una función, la compañía decide realizar una encuesta para obtener la opinión del público.</p>

    <div class="inciso">
      <div class="inciso-texto">(c)
        <div class="subinciso">(i) <strong>Indique</strong> una desventaja de que la compañía encueste únicamente al primer $5\\%$ del público que sale del teatro.</div>
        <div class="subinciso">(ii) <strong>Describa</strong> brevemente cómo podría la compañía recoger la opinión del $5\\%$ del público utilizando el método de muestreo sistemático.</div>
        <div class="subinciso">(iii) <strong>Indique</strong> qué método de muestreo debería utilizarse si se desea que la encuesta sea representativa del número de niños y del número de adultos en el público.</div>
      </div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <p>El año pasado se vendieron $36\\,000$ entradas para <em>La Bella Durmiente</em>.</p>
    <p>El siguiente diagrama de caja y bigotes muestra la cantidad gastada por el público en la tienda de recuerdos cuando asistió a la función.</p>

    <div class="diagrama-centro">
      <svg id="svg-p7d" width="380" height="92" viewBox="0 0 380 92" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, sans-serif; font-size: 10.5px;">
        <g id="grid-p7d" stroke="#94a3b8" stroke-width="0.6"></g>
        <!-- Box and whisker: x = 35 + val * 12 (0->35, 25->335) -->
        <!-- Bigote izq: 0 a 3 (35 a 71) -->
        <line x1="35" y1="22" x2="35" y2="48" stroke="#111" stroke-width="1.8"/>
        <line x1="35" y1="35" x2="71" y2="35" stroke="#111" stroke-width="1.8"/>
        <!-- Caja: Q1=3 (71) a Q3=13 (191), Mediana=7 (119) -->
        <rect x="71" y="22" width="120" height="26" fill="none" stroke="#111" stroke-width="1.8"/>
        <line x1="119" y1="22" x2="119" y2="48" stroke="#111" stroke-width="1.8"/>
        <!-- Bigote der: 13 a 25 (191 a 335) -->
        <line x1="191" y1="35" x2="335" y2="35" stroke="#111" stroke-width="1.8"/>
        <line x1="335" y1="22" x2="335" y2="48" stroke="#111" stroke-width="1.8"/>
        <g id="labels-p7d" fill="#111"></g>
        <text x="185" y="86" text-anchor="middle" font-size="11">Cantidad gastada ($)</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(d)
        <div class="subinciso">(i) <strong>Estime</strong> el número de personas que gastaron entre $\\$3$ y $\\$25$.</div>
        <div class="subinciso">(ii) La mitad del público gastó menos de $\\$a$. <strong>Estime</strong> el valor de $a$.</div>
      </div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>Este año la compañía volverá a realizar $60$ funciones y espera vender $18$ entradas adicionales en cada función.</p>
    <div class="inciso">
      <div class="inciso-texto">(e)
        <div class="subinciso">(i) <strong>Calcule</strong> la media del número de entradas que la compañía espera vender este año en cada función.</div>
        <div class="subinciso">(ii) <strong>Indique</strong> qué efecto, si es que tiene alguno, produciría este aumento en la venta de entradas sobre la varianza del número de entradas vendidas en cada función.</div>
      </div>
      <div class="inciso-puntaje">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
