import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelos exponenciales y comparación de crecimiento de taxis",
    tipo: 1,
    puntos: 17,
    traza: "2008MAYMSL02-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una ciudad está preocupada por la contaminación y decide analizar el número de personas que utilizan taxis. Al final del año 2000 había $280$ taxis en la ciudad. Después de $n$ años, el número de taxis, $T$, en la ciudad viene dado por</p>
      <p style="text-align:center;">$$T = 280 \\times 1.12^n.$$</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el número de taxis en la ciudad al final de 2005.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el año en el que el número de taxis duplica el número de taxis que había al final de 2000.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <p>Al final de 2000 había $25\\,600$ personas en la ciudad que utilizaban taxis. Después de $n$ años, el número de personas, $P$, en la ciudad que utilizan taxis viene dado por</p>
      <p style="text-align:center;">$$P = \\frac{2\\,560\\,000}{10 + 90e^{-0.1n}}.$$</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $P$ al final de 2005, dando su respuesta redondeada al número entero más próximo.</div>
          <div class="subapartado">(ii) Después de siete años completos, ¿será el valor de $P$ el doble de su valor al final de 2000? <strong>Justifique</strong> su respuesta.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <p>Sea $R$ la razón entre el número de personas que utilizan taxis en la ciudad y el número de taxis. La ciudad reducirá el número de taxis si $R < 70$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $R$ al final de 2000.</div>
          <div class="subapartado">(ii) ¿Después de cuántos años completos reducirá la ciudad por primera vez el número de taxis?</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
