import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.2. Asíntotas horizontales",
    titulo: "Función exponencial: cortes, asíntota y gráfica",
    tipo: 1,
    puntos: 7,
    traza: "2016MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ2-03</span>
      </div>

      <p><strong>${i}.</strong> Sea $f(x) = \\mathrm{e}^{0.5x} - 2$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) Para el gráfico de $f$:</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(i) &nbsp;<strong>escriba</strong> la ordenada en el origen (intersección con el eje $y$);</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;<strong>halle</strong> la intersección con el eje $x$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(iii) &nbsp;<strong>escriba</strong> la ecuación de la asíntota horizontal.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
      </div>

      <div class="respuesta-pagina-aparte">
        <div class="inciso">
          <div class="inciso-texto">(b) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$, para $-4 \\le x \\le 4$.</div>
          <div class="inciso-puntos">[3]</div>
        </div>
        <div class="cuadro-diagrama">
          <tlacuache-ejes width="360" height="360" x-min="-4" x-max="4.4" y-min="-3" y-max="6.6"
              x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
          </tlacuache-ejes>
        </div>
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
