import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Modelo sinusoidal de mareas: amplitud y periodo",
    tipo: 1,
    puntos: 14,
    traza: "2017MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> No escriba soluciones en esta página. Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Comience cada pregunta en una página nueva.</p>

      </div>
      <p>
        En la playa Grande Anse, la altura del agua en metros se modela mediante la función $h(t) = p\\cos(q \\times t) + r$, donde $t$ es el número de horas transcurridas después de las 21:00 horas del 10 de diciembre de 2017. La siguiente figura muestra la gráfica de $h$, para $0 \\le t \\le 72$.
      </p>
      <div class="figura-box">
        <tlacuache-ejes width="460" height="260" x-min="0" x-max="75" y-min="0" y-max="1.8"
            x-step="24" y-step="0.5" x-label="t" y-label="h(t)" grid="none">
          <tlacuache-plot fn="0.45*cos(4*pi/25*x) + 1.05" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="6.25,0.6; 12.5,1.5" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>El punto $\\text{A}(6.25, 0.6)$ representa la primera marea baja y $\\text{B}(12.5, 1.5)$ representa la siguiente marea alta.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;¿Cuánto tiempo transcurre entre la primera marea baja y la siguiente marea alta?</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Halle</strong> la diferencia de altura entre la marea baja y la marea alta.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> el valor de</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(i) &nbsp;$p$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;$q$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(iii) &nbsp;$r$.</div>
        <div class="inciso-puntos">[7]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;Hay dos mareas altas el 12 de diciembre de 2017. ¿A qué hora ocurre la segunda marea alta?</div>
        <div class="inciso-puntos">[3]</div>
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
