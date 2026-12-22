import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal: probabilidades y valor inverso",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ1-01</span>
      </div>

      <p><strong>${i}.</strong> Una variable aleatoria $X$ sigue una distribución normal con media $20$ y desviación típica $4$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) En el siguiente diagrama, <strong>sombree</strong> la región que representa $\\text{P}(X \\le 25)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="cuadro-diagrama">
        <svg width="340" height="145" viewBox="0 0 340 145" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="125" x2="315" y2="125" stroke="#111" stroke-width="1.4"/>
          <path d="M 30 123 C 75 121, 100 90, 125 50 C 142 24, 156 15, 170 15 C 184 15, 198 24, 215 50 C 240 90, 265 121, 310 123"
                fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Escriba</strong> $\\text{P}(X \\le 25)$, aproximado a dos cifras decimales.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(c) Sea $\\text{P}(X \\le c) = 0.7$. <strong>Escriba</strong> el valor de $c$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
