import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Probabilidades en distribución normal por simetría",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La variable aleatoria $X$ sigue una distribución normal con media $100$. La siguiente figura muestra la curva normal de $X$.</p>
      <div class="figura-box">
        <tlacuache-dist-normal dim="190,380" mean="100" s="10" xmin="107" xmax="135" xtick="107" xlabel="x"></tlacuache-dist-normal>
      </div>
      <p>Sea $R$ la región sombreada bajo la curva, a la derecha de $107$. El área de $R$ es $0.24$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> $P(X &gt; 107)$.</div>
        <div class="inciso-puntos">[1]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $P(100 &lt; X &lt; 107)$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> $P(93 &lt; X &lt; 107)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
