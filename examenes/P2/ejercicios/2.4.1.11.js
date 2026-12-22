import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Decaimiento exponencial del carbono-14 y logaritmos",
    tipo: 1,
    puntos: 7,
    traza: "2021MAYAASL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
    </div>

    <p><strong>${i}.</strong> 
      Todas las plantas que están vivas contienen un isótopo del carbono llamado carbono-14. Cuando una planta se muere el isótopo empieza a desintegrarse, de modo que la cantidad de carbono-14 que está presente en los restos de la planta va disminuyendo. El tiempo que ha transcurrido desde la muerte de una planta dada se puede determinar midiendo la cantidad de carbono-14 que aún está presente en los restos.
    </p>
    <p>
      La cantidad ($A$) de carbono-14 que está presente en una planta $t$ años después de su muerte se puede modelizar mediante $A = A_0 \\text{e}^{-kt}$, donde $t \\ge 0$ y $A_0, k$ son constantes positivas.
    </p>
    <p>Por definición, una planta tiene $100$ unidades de carbono-14 en el momento de su muerte.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Muestre que</strong> $A_0 = 100$.</div>
      <span class="puntos">[1]</span>
    </div>

    <p>Se sabe que el tiempo que tarda en desintegrarse la mitad de la cantidad inicial de carbono-14 es igual a $5730$ años.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Muestre que</strong> $k = \\dfrac{\\ln 2}{5730}$.</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong>, redondeando al múltiplo de $10$ años más próximo, el tiempo que tarda en desintegrarse el $25\\%$ del carbono-14 tras la muerte de la planta.</div>
      <span class="puntos">[3]</span>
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
