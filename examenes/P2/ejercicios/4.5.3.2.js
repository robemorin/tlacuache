import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, binomial y modelo lineal (Fred Express)",
    tipo: 1,
    puntos: 15,
    traza: "2024MAYAIHL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La empresa Fred Express reparte paquetes. Por experiencia previa, el tiempo que tarda, $T$, en entregar un paquete sigue una distribución normal con media $64$ horas y desviación estándar $12$ horas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> $\\mathrm{P}(T &lt; 64)$.</div>
        <div class="pts">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\mathrm{P}(44 &lt; T &lt; 64)$.</div>
        <div class="pts">[2]</div>
      </div>

      <p>El $30\\%$ de los paquetes se entregan en menos de $k$ horas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Dibuje aproximadamente</strong> un diagrama de esta distribución normal, sombreando la región que representa $\\mathrm{P}(T &lt; k)$.</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el valor de $k$.</div>
        <div class="pts">[4]</div>
      </div>

      <p>Para el control de calidad, el gerente selecciona al azar cinco paquetes salientes. Estas selecciones son independientes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que exactamente dos de estos paquetes se entreguen en menos de $k$ horas.</div>
        <div class="pts">[3]</div>
      </div>

      <p>Fred Express cobra una tarifa fija de $\\$4.50$ por cualquier paquete que pese $1\\text{ kg}$ o menos. Los paquetes más pesados tienen un cargo adicional de $\\$2.00$ por $\\text{kg}$. Este cargo se aplica a cualquier peso <strong>que exceda</strong> de $1\\text{ kg}$. Por ejemplo, un paquete de $1.5\\text{ kg}$ tiene un cargo adicional de $\\$1.00$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Escriba</strong> una expresión para el monto cobrado por entregar un paquete de peso $x\\text{ kg}$, donde $x &gt; 1$.</div>
        <div class="pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el monto que cobra Fred Express por un paquete de $5.3\\text{ kg}$.</div>
        <div class="pts">[1]</div>
      </div>

      <p>A Meiling le cobran $\\$7.20$ por la entrega de un paquete.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> el peso del paquete de Meiling.</div>
        <div class="pts">[2]</div>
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
