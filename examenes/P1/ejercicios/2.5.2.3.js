import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Amplitud, periodo y gráfica de función seno",
    tipo: 1,
    puntos: 7,
    traza: "2016MAYMSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ1-03</span>
      </div>

      <p><strong>${i}.</strong> Sea $f(x) = 3\\sin\\left(\\dfrac{\\pi}{2}x\\right)$, para $0 \\le x \\le 4$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) (i) <strong>Escriba</strong> la amplitud de $f$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> el periodo de $f$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="24"></tlacuache-renglon>
      </div>

      <div class="inciso" style="margin-top:14px;">
        <div class="inciso-texto">(b) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="figura-centrada">
        <tlacuache-ejes width="360" height="270" x-min="0" x-max="4.5" y-min="-4" y-max="4" x-step="1" y-step="1" x-label="x" y-label="y" grid="major"></tlacuache-ejes>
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
