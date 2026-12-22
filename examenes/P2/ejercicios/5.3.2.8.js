import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de ganancia diaria con derivadas (Batidos)",
    tipo: 1,
    puntos: 13,
    traza: "2024MAYAIHL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una tienda utiliza el siguiente modelo para estimar $n$, el número de batidos vendidos por día, en términos de $x$, el precio de un solo batido en pesos.</p>
      $$n = \\frac{40\\,000}{x^2}$$
      <p>El número máximo de batidos que la tienda puede preparar en un día es $400$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el precio máximo que podrían cobrar por batido para que la tienda venda $400$ en un día.</div>
        <div class="pts">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En un día en el que la tienda vende batidos a $50$ pesos cada uno, utilice el modelo para <strong>hallar</strong>:</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) el número de batidos vendidos;</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el ingreso total por los batidos vendidos.</div>
        <div class="pts">[2]</div>
      </div>

      <p>El costo de preparar cada batido es de $20$ pesos. La ganancia diaria ($P$) es el ingreso total por la venta de batidos de ese día menos el costo de prepararlos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Muestre que</strong>, según el modelo, $P = \\dfrac{40\\,000}{x} - \\dfrac{800\\,000}{x^2}$.</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> $\\dfrac{\\mathrm{d}P}{\\mathrm{d}x}$.</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) <strong>Halle</strong> el valor de $x$ para el cual $\\dfrac{\\mathrm{d}P}{\\mathrm{d}x} = 0$.</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iv) <strong>Halle</strong> el número de batidos vendidos cuando se maximiza la ganancia.</div>
        <div class="pts">[9]</div>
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
